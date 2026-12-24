<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Astra 6.3 / Split Signal · @0_xSan</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#030409;color:white;display:grid;min-height:100dvh;place-items:center;overflow:hidden}
main{position:relative;user-select:none;touch-action:manipulation}canvas{display:block;width:100%;height:100%}
button,input{position:absolute;cursor:pointer;appearance:none;outline-offset:1px;color:#fff;background:transparent;margin:0;padding:0;border:0}
button{border-radius:6px}button:hover,button:focus-visible{background:#b9d2ff25}button:focus-visible,input:focus-visible{outline:2px solid #b9d2ff}
input{opacity:.001}input:focus-visible{opacity:1}input::-webkit-slider-thumb{appearance:none;width:1px;height:2px;background:transparent}
</style></head>
<body><main id="surface">
<canvas width="1920" height="1080" id="screen" aria-label="Astra 6.3 compares 75 synthetic five-minute predictions using a fixed ticket and a directional simulation with a loss limit."></canvas>
<button id="play" aria-label="Play or pause" title="Play or pause (Space)"></button>
<button id="view" aria-label="Switch to portrait or landscape" title="Portrait / landscape (V)"></button>
<button id="risk" aria-label="Toggle drawdown stop" title="Replay with or without the stop (D)"></button>
<button id="fee" aria-label="Toggle simulated costs" title="Replay with or without costs (C)"></button>
<button id="full" aria-label="Full screen" title="Full screen (F)"></button>
<input id="seek" type="range" aria-label="Replay time" title="Seek · 1 to 5 for key moments" min="0" max="28" step="0.001" value="0">
</main><script>
{{app}}
</script></body></html>
