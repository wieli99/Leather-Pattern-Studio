import { isIndicator } from "../model/indicators";
import { variants, pointCount, type Mode } from "./construction";
import { groupKeys, transformShortcuts } from "../vue/tools";
import { toolName } from "../vue/toolCatalog";
import { findPluginTool } from "../plugins/registry";
import { t } from "../i18n";
export interface HintState {
  mode: Mode;
  units?: string;
  stitchMode?: boolean;
  stitch?: {
    tool?: string | null;
    transferPlacement?: { phase?: "hover" | "placed" } | null;
    editingHoles?: boolean;
    addingRun?: boolean;
  };

  pending: readonly unknown[];
  selected: readonly string[];
  segmentSelection?: readonly unknown[];
  transformTool: "move" | "rotate" | "scale" | "mirror" | "corner" | null;
  offsetActive?: boolean;
  alignActive?: boolean;
  pluginTool?: { key: string } | null;
  calibration?: { stage: "point1" | "point2" | "review"; confirmed?: unknown } | null;
  trimMode?: boolean;
  objectPicker?: boolean;
  array?: { kind: string } | null;
  arrayHasConfirmedPlacement?: boolean;
  arrayStage?: "endpoint1" | "endpoint2" | "center" | "review";
  pathCopy?: { picker: "source" | "path" | null } | null;
  booleanOperation?: string | null;
  boolean?: { picker: "target" | "cutters" | null } | null;
  placingPivot: boolean;
  active?: readonly { kind: string }[];
  measurementFields?: readonly string[];
  polygonSides?: number;
  measurementSections?: number;
  measurementsVisible?: boolean;
  gesture?: { kind: string; handleSide?: string } | null;
  guideDrag?: { axis: "x" | "y" } | null;
}
export interface HintControl {
  id: string;
  gesture: string;
  action: string;
}
export interface EditorHint {
  action: string;
  controls: HintControl[];
}
function canvasHelp(s: HintState, hint: EditorHint): EditorHint {
  const navigation = new Set([
    "pan",
    "scroll",
    "zoom",
    "fit",
    "fit-selection",
  ]);
  const controls = hint.controls.filter((row) => !navigation.has(row.id));
  if (
    s.array ||
    s.pathCopy ||
    s.booleanOperation ||
    s.transformTool ||
    s.offsetActive ||
    s.alignActive ||
    s.calibration ||
    s.pluginTool ||
    s.stitchMode ||
    s.objectPicker ||
    s.trimMode
  ) {
    if (!controls.some((row) => row.id === "buttons"))
      controls.push({
        id: "buttons",
        gesture: t("hint.gestures.enterSpaceButton"),
        action: t("hint.controls.activateButton"),
      });
    for (let i = controls.length - 1; i >= 0; i--)
      if (["values", "fields", "continue-fields"].includes(controls[i].id))
        controls.splice(i, 1);
    controls.push({
      id: "fields",
      gesture: t("hint.gestures.tabShiftTab"),
      action: t("hint.controls.nextPreviousControl"),
    });
  }
  controls.push(
    { id: "pan", gesture: t("hint.gestures.spaceDragMiddleDrag"), action: t("hint.controls.pan") },
    ...(!s.stitch?.transferPlacement
      ? [{ id: "scroll", gesture: t("hint.gestures.scroll"), action: t("hint.controls.pan") }]
      : []),
    { id: "zoom", gesture: t("hint.gestures.ctrlCmdScroll"), action: t("hint.controls.zoom") },
    { id: "fit", gesture: t("hint.gestures.ctrlCmdShiftF"), action: t("hint.controls.fitAll") },
  );
  if (s.selected.length)
    controls.push({
      id: "fit-selection",
      gesture: t("hint.gestures.shiftF"),
      action: t("hint.controls.fitSelection"),
    });
  return { action: hint.action, controls };
}
export function editorHint(
  s: HintState,
  editing = "",
  numeric = false,
): EditorHint {
  const hint = buildHint(s, editing, numeric);
  if (editing) return hint;
  return canvasHelp(s, hint);
}
function buildHint(
  s: HintState,
  editing: string,
  numeric: boolean,
): EditorHint {
  const controls: HintControl[] = [];
  const add = (id: string, gesture: string, action: string) =>
    controls.push({ id, gesture, action });
  let action = t("hint.actions.clickEdgeDragSelect");
  if (editing) {
    action = editing === "text" ? t("hint.actions.editText") : t("hint.actions.enterValue");
    const arrayCancel =
      s.arrayStage !== "review" && s.arrayHasConfirmedPlacement
        ? t("hint.controls.restorePreviousPoint")
        : t("hint.controls.discardArrayPreview");
    add(
      "confirm",
      editing === "text" ? t("hint.gestures.ctrlCmdEnter") : t("hint.gestures.enter"),
      s.objectPicker && ["array", "transform"].includes(editing)
        ? t("hint.controls.confirmValue")
        : editing === "array"
          ? s.arrayStage === "review"
            ? t("hint.controls.applyCopies")
            : t("hint.controls.confirmPoint")
          : editing === "path-copy" || editing === "measurement"
            ? t("hint.controls.confirmValue")
            : t("hint.controls.apply"),
    );
    add(
      "cancel",
      t("hint.gestures.esc"),
      editing === "array"
        ? arrayCancel
        : editing === "transform" && s.placingPivot
          ? t("hint.controls.restorePreviousPivot")
          : editing === "path-copy"
            ? t("hint.controls.discardPreview")
            : ["transform", "stitch"].includes(editing)
              ? t("hint.controls.discardPreview")
              : t("hint.controls.cancelEdit"),
    );
    if (editing === "text") {
      add("newline", t("hint.gestures.enter"), t("hint.controls.newLine"));
      add("outside", t("hint.gestures.clickOutside"), t("hint.controls.apply"));
    } else if (["property", "rename"].includes(editing))
      add("blur", t("hint.gestures.leaveField"), t("hint.controls.apply"));
    if (numeric) {
      add("field-step", t("hint.gestures.upDown"), t("hint.controls.adjustByFieldStep"));
      add("field-wheel", t("hint.gestures.altScroll"), t("hint.controls.adjustValue"));
      add("field-modifiers", t("hint.gestures.shiftCtrlAltScroll"), t("hint.controls.stepsOf5Or10"));
    }
    add("fields", t("hint.gestures.tabShiftTab"), t("hint.controls.nextPreviousControl"));
    return { action, controls };
  }
  if (s.objectPicker && !s.array) {
    action = t("hint.actions.chooseVisibleUnlockedSourceObjects");
    add("selection", t("hint.gestures.shiftClick"), t("hint.controls.addRemoveSourceObjects"));
    add("confirm", t("hint.gestures.rightClickCanvas"), t("hint.controls.confirmSelection"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.discardPreview"));
    return { action, controls };
  }
  if (s.array) {
    action =
      s.arrayStage === "center"
        ? t("hint.actions.selectCenterPoint")
        : s.arrayStage === "endpoint1"
          ? t("hint.actions.selectEndpoint1")
          : s.arrayStage === "endpoint2"
            ? t("hint.actions.selectEndpoint2")
            : t("hint.actions.reviewArray");
    if (s.objectPicker) {
      action = t("hint.actions.chooseVisibleUnlockedSourceObjects");
      add("selection", t("hint.gestures.shiftClick"), t("hint.controls.addRemoveSourceObjects"));
    }
    if (!s.objectPicker && s.arrayStage !== "review") {
      add("angles", t("hint.gestures.shift"), t("hint.controls.snapDirection45"));
      add("axes", t("hint.gestures.xY"), t("hint.controls.constrainAxisRepeatRelease"));
      add("snap", t("hint.gestures.alt"), t("hint.controls.bypassObjectGridSnapping"));
    }
    add(
      "count",
      t("hint.gestures.shiftScroll"),
      s.array.kind === "rectangular" && s.arrayStage === "endpoint2"
        ? t("hint.controls.changeRepeat")
        : t("hint.controls.changeNumber"),
    );
    if (s.array.kind === "radial" && !s.objectPicker)
      add("center", "V", t("hint.controls.repositionCenter"));
    add("fields", t("hint.gestures.tabShiftTab"), t("hint.controls.nextPreviousControl"));
    add(
      "confirm",
      t("hint.gestures.enterCanvasRightClick"),
      s.objectPicker
        ? t("hint.controls.confirmSelection")
        : s.arrayStage === "review"
          ? t("hint.controls.applyCopies")
          : t("hint.controls.confirmPoint"),
    );
    add(
      "cancel",
      t("hint.gestures.esc"),
      s.arrayStage === "review"
        ? t("hint.controls.discardArrayPreview")
        : s.arrayHasConfirmedPlacement
          ? t("hint.controls.restorePreviousPoint")
          : t("hint.controls.discardArrayPreview"),
    );
    return { action, controls };
  }
  if (s.pathCopy) {
    action = s.pathCopy.picker
      ? s.pathCopy.picker === "source" ? t("hint.actions.chooseSourceCanvasModelObjects") : t("hint.actions.choosePathCanvasModelObjects")
      : t("hint.actions.reviewCopiesAlongPath");
    add("apply", t("hint.gestures.enterCanvasRightClick"), t("hint.controls.apply"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.discardPreview"));
    add("fields", t("hint.gestures.tabShiftTab"), t("hint.controls.nextPreviousControl"));
    return { action, controls };
  }
  if (s.booleanOperation) {
    action =
      s.boolean?.picker === "target"
        ? t("hint.actions.chooseTargetOriginalObjects")
        : s.boolean?.picker === "cutters"
          ? t("hint.actions.chooseObjectsAddRemoveOperation")
          : t("hint.actions.reviewResultActivatePickerChange");
    if (s.boolean?.picker !== "target")
      add("apply", t("hint.gestures.enterCanvasRightClick"), t("hint.controls.apply"));
    add("buttons", t("hint.gestures.enterSpaceButton"), t("hint.controls.activateButton"));
    add("fields", t("hint.gestures.tabShiftTab"), t("hint.controls.nextPreviousControl"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.discardPreview"));
    return { action, controls };
  }
  if (s.stitchMode) {
    if (s.stitch?.tool === null)
      return {
        action: t("hint.actions.selectStitchingToolBelowClick"),
        controls: [
          { id: "stitch-exit", gesture: t("hint.gestures.esc"), action: t("hint.controls.returnSelect") },
          {
            id: "stitch-select",
            gesture: t("hint.gestures.shiftClick"),
            action: t("hint.controls.toggleStitchLineSelection"),
          },
          {
            id: "stitch-all",
            gesture: t("hint.gestures.altClickAltShiftClick"),
            action: t("hint.controls.selectAllStitchingPieceAdd"),
          },
          {
            id: "stitch-holes",
            gesture: t("hint.gestures.ctrlClickCtrlShiftClick"),
            action: t("hint.controls.selectHoleToggleHoles"),
          },
          {
            id: "stitch-delete",
            gesture: t("hint.gestures.delete"),
            action: t("hint.controls.deleteSelectedStitching"),
          },
        ],
      };
    if (
      s.stitch?.tool &&
      ["link", "unlink", "merge", "split", "delete"].includes(s.stitch?.tool)
    )
      return {
        action:
          t("hint.actions.selectLinesForOperationThen"),
        controls: [
          {
            id: "stitch-select",
            gesture: t("hint.gestures.shiftClick"),
            action: t("hint.controls.addRemoveLines"),
          },
          {
            id: "stitch-apply",
            gesture: t("hint.gestures.enterRightClick"),
            action: t("hint.controls.applyOperation"),
          },
          { id: "stitch-cancel", gesture: t("hint.gestures.esc"), action: t("hint.controls.discardPreview") },
        ],
      };
    if (s.stitch?.tool === "continue")
      return {
        action:
          t("hint.actions.continueSelectedSectionReviewSpacing"),
        controls: [
          {
            id: "continue-apply",
            gesture: t("hint.gestures.enterRightClick"),
            action: t("hint.controls.applyContinuation"),
          },
          {
            id: "continue-cancel",
            gesture: t("hint.gestures.esc"),
            action: t("hint.controls.discardContinuation"),
          },
          {
            id: "continue-fields",
            gesture: t("hint.gestures.tabShiftTab"),
            action: t("hint.controls.nextPreviousField"),
          },
        ],
      };
    if (s.stitch?.transferPlacement)
      return {
        action:
          t("hint.actions.clickPlaceTransferPreviewThen"),
        controls: [
          {
            id: "transfer-apply",
            gesture: t("hint.gestures.enterRightClick"),
            action: t("hint.controls.confirmPlacedTransfer"),
          },
          {
            id: "transfer-rotate",
            gesture: t("hint.gestures.scrollShiftAlt"),
            action: t("hint.controls.transferRotationSteps"),
          },

          { id: "transfer-cancel", gesture: t("hint.gestures.esc"), action: t("hint.controls.cancelTransfer") },
        ],
      };
    return {
      action: s.stitch?.editingHoles
        ? t("hint.actions.ctrlClickHoleCtrlShift")
        : s.stitch?.addingRun
          ? t("hint.actions.clickEdgeWhereNewRun")
          : t("hint.actions.hoverEdgePreviewStitchingClick"),
      controls: [
        {
          id: "stitch-all",
          gesture: t("hint.gestures.altClickAltShiftClick"),
          action: t("hint.controls.selectAllStitchingPieceAdd"),
        },
        {
          id: "stitch-holes",
          gesture: t("hint.gestures.ctrlClickCtrlShiftClick"),
          action: t("hint.controls.selectHoleToggleHoles"),
        },
        {
          id: "stitch-place",
          gesture: t("hint.gestures.shiftClickNewAdjacentEdge"),
          action: t("hint.controls.placeMergeCompatibleNeighboringStitching"),
        },
        {
          id: "stitch-merge",
          gesture: s.stitch?.editingHoles ? t("hint.gestures.ctrlShiftClick") : t("hint.gestures.shiftClick"),
          action: s.stitch?.editingHoles
            ? t("hint.controls.addRemoveHolesSelection")
            : t("hint.controls.toggleLinesShiftClickFree"),
        },
        {
          id: "stitch-apply",
          gesture: t("hint.gestures.enter"),
          action: t("hint.controls.applyOperation"),
        },
        {
          id: "stitch-cancel",
          gesture: t("hint.gestures.esc"),
          action: t("hint.controls.cancelOperation"),
        },
        {
          id: "stitch-delete",
          gesture: t("hint.gestures.delete"),
          action: t("hint.controls.deleteSelectedLines"),
        },
      ],
    };
  }
  const n = s.pending.length;
  if (s.guideDrag) {
    action = t("hint.actions.dragPositionGuideline");
    add(
      "guide-step",
      t("hint.gestures.drag"),
      s.units && s.units !== "mm" ? t("hint.controls.stepsSixteenthInch") : t("hint.controls.stepsOneMm"),
    );
    add(
      "guide-coarse",
      t("hint.gestures.ctrl"),
      s.units && s.units !== "mm" ? t("hint.controls.stepsOneInch") : t("hint.controls.stepsTenMm"),
    );
    add(
      "guide-medium",
      t("hint.gestures.shift"),
      s.units && s.units !== "mm" ? t("hint.controls.stepsQuarterInch") : t("hint.controls.stepsFiveMm"),
    );
    add("snap", t("hint.gestures.alt"), t("hint.controls.freePlacement"));
    add("guide-remove", t("hint.gestures.dropRuler"), t("hint.controls.removeGuideline"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.cancelGuidelineDrag"));
  } else if (s.gesture?.kind === "vertex" && !s.gesture.handleSide) {
    action = t("hint.actions.dragMoveAnchor");
    add("angle", t("hint.gestures.shift"), t("hint.controls.constrainMovement45"));
    add("snap", t("hint.gestures.alt"), t("hint.controls.bypassObjectGridSnapping"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.cancelEdit"));
  } else if (s.placingPivot) {
    action = t("hint.actions.clickPlacePivot");
    add("snap", t("hint.gestures.alt"), t("hint.controls.bypassObjectGridSnapping"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.restorePreviousPivot"));
  } else if (s.alignActive) {
    action = t("hint.actions.chooseHorizontalVerticalArrangement");
    add("apply", t("hint.gestures.enterRightClick"), t("hint.controls.applyAlignment"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.discardAlignmentPreview"));
  } else if (s.calibration) {
    if (s.calibration.stage === "review") {
      action = t("hint.actions.enterRealDistanceBetweenTwo");
      add("apply", t("hint.gestures.enterRightClick"), t("hint.controls.scaleImage"));
      add("values", t("hint.gestures.tab"), t("hint.controls.editKnownDistance"));
      add("cancel", t("hint.gestures.esc"), t("hint.controls.discardCalibration"));
    } else {
      action = s.calibration.stage === "point1" ? t("hint.actions.clickPoint1Image") : t("hint.actions.clickPoint2Image");
      if (s.calibration.stage === "point2" || s.calibration.confirmed) add("angle", t("hint.gestures.shift"), t("hint.controls.constrain45"));
      add("cancel", t("hint.gestures.esc"), s.calibration.confirmed ? t("hint.controls.keepPreviousPoint") : s.calibration.stage === "point2" ? t("hint.controls.pickPoint1Again") : t("hint.controls.discardCalibration"));
    }
  } else if (s.pluginTool) {
    const tool = findPluginTool(s.pluginTool.key)?.item;
    action = tool?.description || t("plugins.toolHint", { tool: tool?.name ?? "" });
    add("apply", t("hint.gestures.enterRightClick"), t("hint.controls.apply"));
    add("values", t("hint.gestures.tab"), t("hint.controls.editValues"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.discardPreview"));
  } else if (s.offsetActive) {
    action = t("hint.actions.enterSignedDistanceChooseSharp");
    add("apply", t("hint.gestures.enterRightClick"), t("hint.controls.createOffsetOutlines"));
    add("values", t("hint.gestures.tab"), t("hint.controls.editDistance"));
    add("cancel", t("hint.gestures.esc"), t("hint.controls.discardOffsetPreview"));
  } else if (s.transformTool) {
    action =
      s.transformTool === "mirror"
        ? t("hint.actions.clickAxisStraightEdgeMirror")
        : s.transformTool === "corner"
          ? t("hint.actions.dragCornerRoundChamfer")
          : s.transformTool === "scale" ? t("hint.actions.dragResizeSelection") : s.transformTool === "rotate" ? t("hint.actions.dragRotateSelection") : t("hint.actions.dragMoveSelection");
    add("apply", t("hint.gestures.enterRightClick"), t("hint.controls.apply"));
    if (s.transformTool !== "mirror") add("values", t("hint.gestures.tab"), t("hint.controls.editValues"));
    if (s.transformTool !== "corner") add("pivot", "V", t("hint.controls.placePivot"));
    if (
      s.transformTool !== "mirror" &&
      s.transformTool !== "rotate" &&
      s.transformTool !== "corner"
    )
      add("axis", t("hint.gestures.xY"), t("hint.controls.constrainAxis"));
    if (s.transformTool === "corner")
      add(
        "corner-steps",
        t("hint.gestures.ctrlShiftAlt"),
        s.units && s.units !== "mm"
          ? t("hint.controls.cornerStepsInch")
          : t("hint.controls.cornerStepsMm"),
      );
    if (s.transformTool === "rotate") {
      add("rotation", t("hint.gestures.drag"), t("hint.controls.rotate1Steps"));
      add("rotation-step", t("hint.gestures.ctrlShiftAlt"), t("hint.controls.rotationSteps"));
    } else if (s.transformTool === "move")
      add("snap", t("hint.gestures.alt"), t("hint.controls.bypassObjectGridSnapping"));
  } else if (s.mode === "segment-select") {
    const count = s.segmentSelection?.length ?? 0;
    action = count
      ? t("hint.actions.pressGMoveERotate")
      : t("hint.actions.clickSegmentBetweenCrossingsCorners");
    add("toggle", t("hint.gestures.shiftClick"), t("hint.controls.addRemoveSegments"));
    add("add", t("hint.gestures.shiftDrag"), t("hint.controls.addSegmentsBox"));
    add("crossing", t("hint.gestures.ctrlDrag"), t("hint.controls.selectCrossingSegments"));
    add("all", t("hint.gestures.ctrlCmdA"), t("hint.controls.selectAllSegments"));
    add("insert", t("hint.gestures.altClickEdge"), t("hint.controls.addAnchor"));
    if (count) {
      add("move", "G", t("hint.controls.moveDetaches"));
      add("rotate", "E", t("hint.controls.rotateDetaches"));
      add("scale", "S", t("hint.controls.resizeDetaches"));
      add("mirror", "M", t("hint.controls.mirrorDetaches"));
      add("delete", t("hint.gestures.deleteBackspace"), t("hint.controls.deleteSegments"));
      add("separate", t("hint.gestures.ctrlCmdShiftD"), t("hint.controls.separateIntoObjects"));
      add("duplicate", t("hint.gestures.ctrlCmdD"), t("hint.controls.duplicate"));
      add("measure", t("hint.gestures.holdCtrl"), t("hint.controls.showSegmentLengths"));
    }
    add("variants", t("hint.gestures.vShiftV"), t("hint.controls.switchObjectSelection"));
  } else if (s.mode === "select") {
    if (s.selected.length) action = t("hint.actions.chooseMoveRotateResize");
    add("toggle", t("hint.gestures.shiftClick"), t("hint.controls.addRemoveObjectsSelection"));
    add("add", t("hint.gestures.shiftDrag"), t("hint.controls.addSelection"));
    add("interior", t("hint.gestures.ctrlClick"), t("hint.controls.selectInteriors"));
    add("crossing", t("hint.gestures.ctrlDrag"), t("hint.controls.selectCrossingOutlines"));
    add("insert", t("hint.gestures.altClickEdge"), t("hint.controls.addAnchor"));
    if (s.selected.length) {
      for (const [id, key] of transformShortcuts) add(id, key, toolName(id));
      add("delete", t("hint.gestures.deleteBackspace"), t("hint.controls.deleteSelection"));
      add("duplicate", t("hint.gestures.ctrlCmdD"), t("hint.controls.duplicate"));
      add("measure", t("hint.gestures.holdCtrl"), t("hint.controls.showEdgeMeasurements"));
      if (s.measurementsVisible || s.measurementFields?.length)
        add("values", t("hint.gestures.tab"), t("hint.controls.editMeasurements"));
      if (s.active?.length === 1) {
        const kind = s.active[0].kind;
        if (["polyline", "curve", "control-curve", "line"].includes(kind))
          add("anchors", t("hint.gestures.dragAnchor"), t("hint.controls.moveAnchor"));
        if (kind === "control-curve") {
          add("handles", t("hint.gestures.dragHandle"), t("hint.controls.shapeCurve"));
          add("smooth", t("hint.gestures.doubleClickAnchor"), t("hint.controls.toggleSharpSmooth"));
        }
        if (kind === "text") add("text", t("hint.gestures.doubleClickText"), t("hint.controls.editText"));
      }
    }
  } else if (isIndicator(s.mode)) {
    action =
      n === 0
        ? s.mode === "crosshair"
          ? t("hint.actions.clickDragCenter")
          : t("hint.actions.clickFirstPointDrag")
        : s.mode === "crosshair"
          ? t("hint.actions.clickSetArmRadiusDirection")
          : t("hint.actions.clickSecondPointFinishIndicator");
    add("snap", t("hint.gestures.alt"), t("hint.controls.bypassObjectGridSnapping"));
    if (s.mode !== "size-square") add("angle", t("hint.gestures.shift"), t("hint.controls.constrain45"));
  } else if (s.mode === "measurement") {
    add("sections", t("hint.gestures.upDownShiftScroll"), t("hint.controls.addRemoveEqualSections"));
    if (!n) add("draw-drag", t("hint.gestures.drag"), t("hint.controls.setMeasurementEndpoints"));
    if (n === 1) add("angle", t("hint.gestures.shift"), t("hint.controls.constrain45"));
    action =
      n === 0
        ? t("hint.actions.clickPointA")
        : n === 1
          ? t("hint.actions.clickPointB")
          : t("hint.actions.clickPlaceDimensionLineTab");
  } else if (s.mode === "text") action = t("hint.actions.clickPlaceText");
  else {
    const path = ["polyline", "curve", "control-curve"].includes(s.mode);
    action = n ? t("hint.actions.clickNextPoint") : t("hint.actions.clickFirstPoint");
    if (s.mode === "control-curve")
      action = t("hint.actions.clickAnchorDragForSmooth");
    if (!path) {
      if (!n)
        action = [
          "rectangle-center",
          "circle",
          "ellipse-center",
          "arc",
          "polygon",
        ].includes(s.mode)
          ? t("hint.actions.clickCenter")
          : t("hint.actions.clickFirstPoint");
      else if (s.mode === "rectangle-center")
        action = t("hint.actions.clickSetWidthHeight");
      else if (["rectangle", "ellipse", "polygon-box"].includes(s.mode))
        action = t("hint.actions.clickOppositeCorner");
      else if (s.mode === "polygon") action = t("hint.actions.clickSetSizeRotation");
      else if (s.mode === "circle" || s.mode === "circle-two")
        action =
          s.mode === "circle"
            ? t("hint.actions.clickSetRadius")
            : t("hint.actions.clickDiameterEnd");
      else if (s.mode === "arc")
        action = n === 1 ? t("hint.actions.clickArcStart") : t("hint.actions.clickSetSweep");
      else if (["rectangle-three", "ellipse-center"].includes(s.mode))
        action =
          n === 1
            ? t("hint.actions.clickSetDirectionWidth")
            : t("hint.actions.clickSetHeight");
      else
        action = n === 1 ? t("hint.actions.clickSecondPoint") : t("hint.actions.clickThirdPoint");
      if (s.mode === "arc-three")
        action = [
          t("hint.actions.clickArcStart"),
          t("hint.actions.clickArcEnd"),
          t("hint.actions.clickShapeArc"),
        ][Math.min(n, 2)];
    }
    if (!n && (pointCount(s.mode) === 2 || s.mode === "polyline"))
      add("draw-drag", t("hint.gestures.drag"), t("hint.controls.drawOneGesture"));
    if (path && n) {
      add("finish", t("hint.gestures.enterRightClick"), t("hint.controls.finishPath"));
      if (n >= 3) add("close", t("hint.gestures.doubleClick"), t("hint.controls.closePath"));
    }
    if (
      n &&
      ([
        "polyline",
        "curve",
        "control-curve",
        "circle",
        "circle-two",
        "polygon",
        "arc",
      ].includes(s.mode) ||
        (n === 1 && ["ellipse-center", "arc-three"].includes(s.mode)))
    )
      add("angle", t("hint.gestures.shift"), t("hint.controls.constrain45"));
    if (
      n === 1 &&
      ["rectangle", "rectangle-center", "ellipse", "polygon-box"].includes(
        s.mode,
      )
    )
      add("square", t("hint.gestures.shift"), t("hint.controls.equalWidthHeight"));
    if (n) add("back", t("hint.gestures.backspace"), t("hint.controls.removeLastAnchor"));
    if (s.measurementFields?.length) add("values", t("hint.gestures.tab"), t("hint.controls.editDimensions"));
    if (s.mode.startsWith("polygon"))
      add(
        "sides",
        t("hint.gestures.arrowsShiftScroll"),
        t("hint.controls.changeSides", { n: s.polygonSides ?? 3 }),
      );
    add("snap", t("hint.gestures.alt"), t("hint.controls.bypassObjectGridSnapping"));
    const group = Object.entries(groupKeys).find(([, group]) =>
      (variants[group] as readonly string[]).includes(s.mode),
    );
    if (group) {
      add(
        "variants",
        t("hint.gestures.variantKeys", { key: group[0].toUpperCase() }),
        t("hint.controls.nextPreviousVariant"),
      );
      add("menu", t("hint.gestures.rightClickHoldTool"), t("hint.controls.openVariants"));
    }
  }
  if (
    !s.guideDrag &&
    !controls.some((row) => row.id === "cancel") &&
    (s.mode !== "select" || s.transformTool)
  )
    add("cancel", t("hint.gestures.esc"), t("hint.controls.cancel"));
  return { action, controls };
}
