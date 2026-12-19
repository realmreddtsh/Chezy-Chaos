gdjs.settingsCode = {};
gdjs.settingsCode.localVariables = [];
gdjs.settingsCode.idToCallbackMap = new Map();
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1= [];
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects2= [];
gdjs.settingsCode.GDNewTextObjects1= [];
gdjs.settingsCode.GDNewTextObjects2= [];
gdjs.settingsCode.GDBlackAndWhiteLeftVolumeSettingObjects1= [];
gdjs.settingsCode.GDBlackAndWhiteLeftVolumeSettingObjects2= [];
gdjs.settingsCode.GDNewText2Objects1= [];
gdjs.settingsCode.GDNewText2Objects2= [];
gdjs.settingsCode.GDNewText3Objects1= [];
gdjs.settingsCode.GDNewText3Objects2= [];
gdjs.settingsCode.GDback_9595buttonObjects1= [];
gdjs.settingsCode.GDback_9595buttonObjects2= [];


gdjs.settingsCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("back_button"), gdjs.settingsCode.GDback_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.settingsCode.GDback_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.settingsCode.GDback_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.settingsCode.GDback_9595buttonObjects1[k] = gdjs.settingsCode.GDback_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.settingsCode.GDback_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "title", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SquareWhiteBlueToggle"), gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1.length;i<l;++i) {
    if ( gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1[i].IsChecked(null) ) {
        isConditionTrue_0 = true;
        gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1[k] = gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1[i];
        ++k;
    }
}
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SquareWhiteBlueToggle"), gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1.length;i<l;++i) {
    if ( !(gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1[i].IsChecked(null)) ) {
        isConditionTrue_0 = true;
        gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1[k] = gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1[i];
        ++k;
    }
}
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setBoolean(false);
}
}

}


};

gdjs.settingsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1.length = 0;
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects2.length = 0;
gdjs.settingsCode.GDNewTextObjects1.length = 0;
gdjs.settingsCode.GDNewTextObjects2.length = 0;
gdjs.settingsCode.GDBlackAndWhiteLeftVolumeSettingObjects1.length = 0;
gdjs.settingsCode.GDBlackAndWhiteLeftVolumeSettingObjects2.length = 0;
gdjs.settingsCode.GDNewText2Objects1.length = 0;
gdjs.settingsCode.GDNewText2Objects2.length = 0;
gdjs.settingsCode.GDNewText3Objects1.length = 0;
gdjs.settingsCode.GDNewText3Objects2.length = 0;
gdjs.settingsCode.GDback_9595buttonObjects1.length = 0;
gdjs.settingsCode.GDback_9595buttonObjects2.length = 0;

gdjs.settingsCode.eventsList0(runtimeScene);
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects1.length = 0;
gdjs.settingsCode.GDSquareWhiteBlueToggleObjects2.length = 0;
gdjs.settingsCode.GDNewTextObjects1.length = 0;
gdjs.settingsCode.GDNewTextObjects2.length = 0;
gdjs.settingsCode.GDBlackAndWhiteLeftVolumeSettingObjects1.length = 0;
gdjs.settingsCode.GDBlackAndWhiteLeftVolumeSettingObjects2.length = 0;
gdjs.settingsCode.GDNewText2Objects1.length = 0;
gdjs.settingsCode.GDNewText2Objects2.length = 0;
gdjs.settingsCode.GDNewText3Objects1.length = 0;
gdjs.settingsCode.GDNewText3Objects2.length = 0;
gdjs.settingsCode.GDback_9595buttonObjects1.length = 0;
gdjs.settingsCode.GDback_9595buttonObjects2.length = 0;


return;

}

gdjs['settingsCode'] = gdjs.settingsCode;
