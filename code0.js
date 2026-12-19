gdjs.titleCode = {};
gdjs.titleCode.localVariables = [];
gdjs.titleCode.idToCallbackMap = new Map();
gdjs.titleCode.GDLogoObjects1= [];
gdjs.titleCode.GDLogoObjects2= [];
gdjs.titleCode.GDcopyrightObjects1= [];
gdjs.titleCode.GDcopyrightObjects2= [];
gdjs.titleCode.GDplay_9595buttonObjects1= [];
gdjs.titleCode.GDplay_9595buttonObjects2= [];
gdjs.titleCode.GDsettings_9595buttonObjects1= [];
gdjs.titleCode.GDsettings_9595buttonObjects2= [];
gdjs.titleCode.GDcredits_9595buttonObjects1= [];
gdjs.titleCode.GDcredits_9595buttonObjects2= [];
gdjs.titleCode.GDback_9595buttonObjects1= [];
gdjs.titleCode.GDback_9595buttonObjects2= [];


gdjs.titleCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("credits_button"), gdjs.titleCode.GDcredits_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.titleCode.GDcredits_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.titleCode.GDcredits_9595buttonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.titleCode.GDcredits_9595buttonObjects1[k] = gdjs.titleCode.GDcredits_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.titleCode.GDcredits_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "credits", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("play_button"), gdjs.titleCode.GDplay_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.titleCode.GDplay_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.titleCode.GDplay_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.titleCode.GDplay_9595buttonObjects1[k] = gdjs.titleCode.GDplay_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.titleCode.GDplay_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "game");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("settings_button"), gdjs.titleCode.GDsettings_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.titleCode.GDsettings_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.titleCode.GDsettings_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.titleCode.GDsettings_9595buttonObjects1[k] = gdjs.titleCode.GDsettings_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.titleCode.GDsettings_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "settings", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/wooyawooya.mp3", true, 100, 1);
}
}

}


};

gdjs.titleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.titleCode.GDLogoObjects1.length = 0;
gdjs.titleCode.GDLogoObjects2.length = 0;
gdjs.titleCode.GDcopyrightObjects1.length = 0;
gdjs.titleCode.GDcopyrightObjects2.length = 0;
gdjs.titleCode.GDplay_9595buttonObjects1.length = 0;
gdjs.titleCode.GDplay_9595buttonObjects2.length = 0;
gdjs.titleCode.GDsettings_9595buttonObjects1.length = 0;
gdjs.titleCode.GDsettings_9595buttonObjects2.length = 0;
gdjs.titleCode.GDcredits_9595buttonObjects1.length = 0;
gdjs.titleCode.GDcredits_9595buttonObjects2.length = 0;
gdjs.titleCode.GDback_9595buttonObjects1.length = 0;
gdjs.titleCode.GDback_9595buttonObjects2.length = 0;

gdjs.titleCode.eventsList0(runtimeScene);
gdjs.titleCode.GDLogoObjects1.length = 0;
gdjs.titleCode.GDLogoObjects2.length = 0;
gdjs.titleCode.GDcopyrightObjects1.length = 0;
gdjs.titleCode.GDcopyrightObjects2.length = 0;
gdjs.titleCode.GDplay_9595buttonObjects1.length = 0;
gdjs.titleCode.GDplay_9595buttonObjects2.length = 0;
gdjs.titleCode.GDsettings_9595buttonObjects1.length = 0;
gdjs.titleCode.GDsettings_9595buttonObjects2.length = 0;
gdjs.titleCode.GDcredits_9595buttonObjects1.length = 0;
gdjs.titleCode.GDcredits_9595buttonObjects2.length = 0;
gdjs.titleCode.GDback_9595buttonObjects1.length = 0;
gdjs.titleCode.GDback_9595buttonObjects2.length = 0;


return;

}

gdjs['titleCode'] = gdjs.titleCode;
