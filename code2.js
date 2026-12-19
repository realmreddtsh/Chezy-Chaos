gdjs.creditsCode = {};
gdjs.creditsCode.localVariables = [];
gdjs.creditsCode.idToCallbackMap = new Map();
gdjs.creditsCode.GDNewBBTextObjects1= [];
gdjs.creditsCode.GDNewBBTextObjects2= [];
gdjs.creditsCode.GDqr_9595codeObjects1= [];
gdjs.creditsCode.GDqr_9595codeObjects2= [];
gdjs.creditsCode.GDback_9595buttonObjects1= [];
gdjs.creditsCode.GDback_9595buttonObjects2= [];


gdjs.creditsCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("back_button"), gdjs.creditsCode.GDback_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.creditsCode.GDback_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.creditsCode.GDback_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.creditsCode.GDback_9595buttonObjects1[k] = gdjs.creditsCode.GDback_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.creditsCode.GDback_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "title", false);
}
}

}


};

gdjs.creditsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.creditsCode.GDNewBBTextObjects1.length = 0;
gdjs.creditsCode.GDNewBBTextObjects2.length = 0;
gdjs.creditsCode.GDqr_9595codeObjects1.length = 0;
gdjs.creditsCode.GDqr_9595codeObjects2.length = 0;
gdjs.creditsCode.GDback_9595buttonObjects1.length = 0;
gdjs.creditsCode.GDback_9595buttonObjects2.length = 0;

gdjs.creditsCode.eventsList0(runtimeScene);
gdjs.creditsCode.GDNewBBTextObjects1.length = 0;
gdjs.creditsCode.GDNewBBTextObjects2.length = 0;
gdjs.creditsCode.GDqr_9595codeObjects1.length = 0;
gdjs.creditsCode.GDqr_9595codeObjects2.length = 0;
gdjs.creditsCode.GDback_9595buttonObjects1.length = 0;
gdjs.creditsCode.GDback_9595buttonObjects2.length = 0;


return;

}

gdjs['creditsCode'] = gdjs.creditsCode;
