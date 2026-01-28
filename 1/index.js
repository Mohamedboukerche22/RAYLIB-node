// my first gui window in node js with raylib 

const r = require("raylib")

// player position
/*var position {x,y,z};

var player {
   position
 //  grounded // for 3d i wont use it rn
};*/

var x = 400 ;
var y = 300 ;
r.InitWindow(800,600,"raylib game")
r.SetTargetFPS(60)
// 60fps will be enought so delta time will be 1/60 = 0.016
while(!r.WindowShouldClose()){

    r.BeginDrawing()
     //r.DrawText(TextFormat("FPS: %i", GetFPS()), 10, 40, 20, RED);
     r.DrawFPS(10,40) // wow this is new function does not exist in the c++ API or does it ?
    r.ClearBackground(r.WHITE)
    r.DrawCircle(x,y,15,r.RED);
    r.EndDrawing()
    if(r.IsKeyPressed(r.KEY_UP)) {
        y -= 10;
    }
     if(r.IsKeyPressed(r.KEY_DOWN)) {
        y += 10;
    }
    
    if(r.IsKeyPressed(r.KEY_LEFT)) {
        x -= 10;
    }

     if(r.IsKeyPressed(r.KEY_RIGHT)) {
        x += 10;
    }

}

r.CloseWindow()
