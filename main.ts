namespace SpriteKind {
    export const 똥꾸빵꾸 = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava1, function (sprite, location) {
    game.gameOver(false)
})
sprites.onDestroyed(SpriteKind.Food, function (sprite) {
    info.changeScoreBy(1)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (캐릭터.isHittingTile(CollisionDirection.Bottom)) {
        캐릭터.vy = -200
    }
})
sprites.onDestroyed(SpriteKind.똥꾸빵꾸, function (sprite) {
    info.changeScoreBy(10)
})
info.onScore(10, function () {
    tiles.setWallAt(tiles.getTileLocation(34, 1), false)
    tiles.setWallAt(tiles.getTileLocation(34, 2), false)
    tiles.setWallAt(tiles.getTileLocation(34, 3), false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava0, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile4`, function (sprite, location) {
    tiles.setWallAt(tiles.getTileLocation(77, 9), false)
    tiles.setWallAt(tiles.getTileLocation(79, 9), false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.똥꾸빵꾸, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    tiles.setWallAt(tiles.getTileLocation(54, 10), false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile2`, function (sprite, location) {
    tiles.setWallAt(tiles.getTileLocation(54, 10), false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.swamp.swampTile0, function (sprite, location) {
    if (Math.percentChance(10)) {
        info.changeScoreBy(10)
    }
})
let 캐릭터: Sprite = null
let 코인 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인1 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인2 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인3 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인4 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인5 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인6 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인7 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 스타 = sprites.create(img`
    . . . . . . . b b . . . . . . . 
    . . . . . . b d d b . . . . . . 
    . . . . . b d 5 5 d b . . . . . 
    . . . . b b 5 5 5 5 b b . . . . 
    . . . . b 5 5 5 5 5 5 b . . . . 
    b b b b b 5 5 5 5 1 1 d b b b b 
    b 5 5 5 5 5 5 5 5 1 1 1 5 5 5 b 
    b d d 5 5 5 5 5 5 1 1 1 5 d d b 
    . b d d 5 5 5 5 5 5 5 5 d d b . 
    . . b b 5 5 5 5 5 5 5 5 b b . . 
    . . c b 5 5 5 5 5 5 5 5 b c . . 
    . . c 5 5 5 5 d d 5 5 5 5 c . . 
    . . c 5 5 d b b b b d 5 5 c . . 
    . . c 5 d b c c c c b d 5 c . . 
    . . c c c c . . . . c c c c . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.똥꾸빵꾸)
let 코인9 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
let 코인8 = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    f 5 5 5 5 5 5 e e 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f 5 5 5 5 5 5 e 4 5 5 5 5 5 5 f 
    f f 5 5 5 5 5 5 5 5 5 5 5 5 f f 
    . f f 5 5 5 5 5 5 5 5 5 5 f f . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
캐릭터 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . f f f f f f . . . . . 
    . . . f f e e e e f 2 f . . . . 
    . . f f e e e e f 2 2 2 f . . . 
    . . f e e e f f e e e e f . . . 
    . . f f f f e e 2 2 2 2 e f . . 
    . . f e 2 2 2 f f f f e 2 f . . 
    . f f f f f f f e e e f f f . . 
    . f f e 4 4 e b f 4 4 e e f . . 
    . f e e 4 d 4 1 f d d e f f . . 
    . . f e e e 4 d d d d f d d f . 
    . . . . f e e 4 e e e f b b f . 
    . . . . f 2 2 2 4 d d e b b f . 
    . . . f f 4 4 4 e d d e b f . . 
    . . . f f f f f f e e f f . . . 
    . . . . f f . . . f f f . . . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`수준1`)
tiles.placeOnTile(캐릭터, tiles.getTileLocation(1, 10))
scene.cameraFollowSprite(캐릭터)
캐릭터.ay = 400
controller.moveSprite(캐릭터, 100, 0)
tiles.placeOnTile(코인, tiles.getTileLocation(0, 12))
tiles.placeOnTile(코인1, tiles.getTileLocation(0, 13))
tiles.placeOnTile(코인2, tiles.getTileLocation(0, 14))
tiles.placeOnTile(코인3, tiles.getTileLocation(1, 12))
tiles.placeOnTile(코인4, tiles.getTileLocation(1, 13))
tiles.placeOnTile(코인5, tiles.getTileLocation(1, 14))
tiles.placeOnTile(코인6, tiles.getTileLocation(33, 5))
tiles.placeOnTile(코인7, tiles.getTileLocation(34, 5))
tiles.placeOnTile(코인8, tiles.getTileLocation(35, 5))
tiles.placeOnTile(코인9, tiles.getTileLocation(30, 0))
tiles.placeOnTile(스타, tiles.getTileLocation(57, 11))
