gdjs.gameCode = {};
gdjs.gameCode.localVariables = [];
gdjs.gameCode.idToCallbackMap = new Map();
gdjs.gameCode.GDRatObjects1= [];
gdjs.gameCode.GDRatObjects2= [];
gdjs.gameCode.GDRatObjects3= [];
gdjs.gameCode.GDMaze_9595WallObjects1= [];
gdjs.gameCode.GDMaze_9595WallObjects2= [];
gdjs.gameCode.GDMaze_9595WallObjects3= [];
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1= [];
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects2= [];
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects3= [];
gdjs.gameCode.GDCheeseObjects1= [];
gdjs.gameCode.GDCheeseObjects2= [];
gdjs.gameCode.GDCheeseObjects3= [];
gdjs.gameCode.GDGhostObjects1= [];
gdjs.gameCode.GDGhostObjects2= [];
gdjs.gameCode.GDGhostObjects3= [];
gdjs.gameCode.GDFlatPixelGameOverDialogObjects1= [];
gdjs.gameCode.GDFlatPixelGameOverDialogObjects2= [];
gdjs.gameCode.GDFlatPixelGameOverDialogObjects3= [];
gdjs.gameCode.GDback_9595buttonObjects1= [];
gdjs.gameCode.GDback_9595buttonObjects2= [];
gdjs.gameCode.GDback_9595buttonObjects3= [];


gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDRatObjects1Objects = Hashtable.newFrom({"Rat": gdjs.gameCode.GDRatObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDCheeseObjects1Objects = Hashtable.newFrom({"Cheese": gdjs.gameCode.GDCheeseObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDCheeseObjects1Objects = Hashtable.newFrom({"Cheese": gdjs.gameCode.GDCheeseObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDMaze_95959595WallObjects1Objects = Hashtable.newFrom({"Maze_Wall": gdjs.gameCode.GDMaze_9595WallObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDGhostObjects1Objects = Hashtable.newFrom({"Ghost": gdjs.gameCode.GDGhostObjects1});
gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDRatObjects1Objects = Hashtable.newFrom({"Rat": gdjs.gameCode.GDRatObjects1});
gdjs.gameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/wooyawooya.mp3", 1, false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "apart.mp3", 1, false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Im Not Ready.mp3", 1, false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/Night In Kyoto.wav", 1, false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() == 4);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/Cherry Blossom.wav", 1, false, 100, 1);
}
}

}


};gdjs.gameCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "title");
}
}

}


};gdjs.gameCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cheese"), gdjs.gameCode.GDCheeseObjects1);
gdjs.copyArray(runtimeScene.getObjects("Rat"), gdjs.gameCode.GDRatObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.physics2.areObjectsColliding(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDRatObjects1Objects, "Physics2", gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDCheeseObjects1Objects, false);
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDCheeseObjects1 */
gdjs.copyArray(runtimeScene.getObjects("temp_cheese_counter"), gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1);
{for(var i = 0, len = gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1[i].SetScore(gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1[i].Score(null) + (1), null);
}
}
{for(var i = 0, len = gdjs.gameCode.GDCheeseObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDCheeseObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.gameCode.GDCheeseObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDCheeseObjects1[i].setPosition(gdjs.random(1920),gdjs.random(1080));
}
}
{for(var i = 0, len = gdjs.gameCode.GDCheeseObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDCheeseObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cheese"), gdjs.gameCode.GDCheeseObjects1);
gdjs.copyArray(runtimeScene.getObjects("Maze_Wall"), gdjs.gameCode.GDMaze_9595WallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.physics2.areObjectsColliding(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDCheeseObjects1Objects, "Physics2", gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDMaze_95959595WallObjects1Objects, false);
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDCheeseObjects1 */
{for(var i = 0, len = gdjs.gameCode.GDCheeseObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDCheeseObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.gameCode.GDCheeseObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDCheeseObjects1[i].setPosition(gdjs.random(1920),gdjs.random(1080));
}
}
{for(var i = 0, len = gdjs.gameCode.GDCheeseObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDCheeseObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ghost"), gdjs.gameCode.GDGhostObjects1);
gdjs.copyArray(runtimeScene.getObjects("Rat"), gdjs.gameCode.GDRatObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDGhostObjects1Objects, gdjs.gameCode.mapOfGDgdjs_9546gameCode_9546GDRatObjects1Objects, 3, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FlatPixelGameOverDialog"), gdjs.gameCode.GDFlatPixelGameOverDialogObjects1);
/* Reuse gdjs.gameCode.GDRatObjects1 */
gdjs.copyArray(runtimeScene.getObjects("temp_cheese_counter"), gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1);
{for(var i = 0, len = gdjs.gameCode.GDRatObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDRatObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i].SetScore((( gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1.length === 0 ) ? 0 :gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1[0].Score(null)), null);
}
}
{for(var i = 0, len = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ghost"), gdjs.gameCode.GDGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDGhostObjects1.length;i<l;++i) {
    if ( gdjs.gameCode.GDGhostObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDGhostObjects1[k] = gdjs.gameCode.GDGhostObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDGhostObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDGhostObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Rat"), gdjs.gameCode.GDRatObjects1);
{for(var i = 0, len = gdjs.gameCode.GDGhostObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGhostObjects1[i].addForceTowardObject((gdjs.gameCode.GDRatObjects1.length !== 0 ? gdjs.gameCode.GDRatObjects1[0] : null), 100, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FlatPixelGameOverDialog"), gdjs.gameCode.GDFlatPixelGameOverDialogObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ghost"), gdjs.gameCode.GDGhostObjects1);
{for(var i = 0, len = gdjs.gameCode.GDGhostObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGhostObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.gameCode.GDGhostObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGhostObjects1[i].setLayer("");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GhostCycle");
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomInRange(5, 10));
}
{for(var i = 0, len = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ghost"), gdjs.gameCode.GDGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDGhostObjects1.length;i<l;++i) {
    if ( !(gdjs.gameCode.GDGhostObjects1[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDGhostObjects1[k] = gdjs.gameCode.GDGhostObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDGhostObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "GhostCycle") >= runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber();
}
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDGhostObjects1 */
{for(var i = 0, len = gdjs.gameCode.GDGhostObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGhostObjects1[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomInRange(3, 6));
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GhostCycle");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ghost"), gdjs.gameCode.GDGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDGhostObjects1.length;i<l;++i) {
    if ( gdjs.gameCode.GDGhostObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDGhostObjects1[k] = gdjs.gameCode.GDGhostObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDGhostObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "GhostCycle") >= runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber();
}
if (isConditionTrue_0) {
/* Reuse gdjs.gameCode.GDGhostObjects1 */
{for(var i = 0, len = gdjs.gameCode.GDGhostObjects1.length ;i < len;++i) {
    gdjs.gameCode.GDGhostObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomInRange(5, 10));
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GhostCycle");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isMusicOnChannelStopped(runtimeScene, 1);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16062620);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(gdjs.randomInRange(0, 4));
}

{ //Subevents
gdjs.gameCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {

{ //Subevents
gdjs.gameCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FlatPixelGameOverDialog"), gdjs.gameCode.GDFlatPixelGameOverDialogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length;i<l;++i) {
    if ( gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i].IsRestartClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[k] = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "game");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FlatPixelGameOverDialog"), gdjs.gameCode.GDFlatPixelGameOverDialogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length;i<l;++i) {
    if ( gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i].IsBackClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[k] = gdjs.gameCode.GDFlatPixelGameOverDialogObjects1[i];
        ++k;
    }
}
gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "title");
}
}

}


};

gdjs.gameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.gameCode.GDRatObjects1.length = 0;
gdjs.gameCode.GDRatObjects2.length = 0;
gdjs.gameCode.GDRatObjects3.length = 0;
gdjs.gameCode.GDMaze_9595WallObjects1.length = 0;
gdjs.gameCode.GDMaze_9595WallObjects2.length = 0;
gdjs.gameCode.GDMaze_9595WallObjects3.length = 0;
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1.length = 0;
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects2.length = 0;
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects3.length = 0;
gdjs.gameCode.GDCheeseObjects1.length = 0;
gdjs.gameCode.GDCheeseObjects2.length = 0;
gdjs.gameCode.GDCheeseObjects3.length = 0;
gdjs.gameCode.GDGhostObjects1.length = 0;
gdjs.gameCode.GDGhostObjects2.length = 0;
gdjs.gameCode.GDGhostObjects3.length = 0;
gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length = 0;
gdjs.gameCode.GDFlatPixelGameOverDialogObjects2.length = 0;
gdjs.gameCode.GDFlatPixelGameOverDialogObjects3.length = 0;
gdjs.gameCode.GDback_9595buttonObjects1.length = 0;
gdjs.gameCode.GDback_9595buttonObjects2.length = 0;
gdjs.gameCode.GDback_9595buttonObjects3.length = 0;

gdjs.gameCode.eventsList2(runtimeScene);
gdjs.gameCode.GDRatObjects1.length = 0;
gdjs.gameCode.GDRatObjects2.length = 0;
gdjs.gameCode.GDRatObjects3.length = 0;
gdjs.gameCode.GDMaze_9595WallObjects1.length = 0;
gdjs.gameCode.GDMaze_9595WallObjects2.length = 0;
gdjs.gameCode.GDMaze_9595WallObjects3.length = 0;
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects1.length = 0;
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects2.length = 0;
gdjs.gameCode.GDtemp_9595cheese_9595counterObjects3.length = 0;
gdjs.gameCode.GDCheeseObjects1.length = 0;
gdjs.gameCode.GDCheeseObjects2.length = 0;
gdjs.gameCode.GDCheeseObjects3.length = 0;
gdjs.gameCode.GDGhostObjects1.length = 0;
gdjs.gameCode.GDGhostObjects2.length = 0;
gdjs.gameCode.GDGhostObjects3.length = 0;
gdjs.gameCode.GDFlatPixelGameOverDialogObjects1.length = 0;
gdjs.gameCode.GDFlatPixelGameOverDialogObjects2.length = 0;
gdjs.gameCode.GDFlatPixelGameOverDialogObjects3.length = 0;
gdjs.gameCode.GDback_9595buttonObjects1.length = 0;
gdjs.gameCode.GDback_9595buttonObjects2.length = 0;
gdjs.gameCode.GDback_9595buttonObjects3.length = 0;


return;

}

gdjs['gameCode'] = gdjs.gameCode;
