// Exercise the HTML script with a simulated canvas/event loop; no browser required.
// Run from the repository root with: node --test tests/test_ui.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function makeDemo() {
    const events = Object.create(null);
    const calls = [];
    const noop = () => {};
    const draw = {
        clearRect: noop, beginPath: noop, moveTo: noop, lineTo: noop,
        stroke: noop, arc: noop, fill: noop, fillText: noop
    };
    const canvas = { width: 800, height: 500, getContext: () => draw,
        getBoundingClientRect: () => ({left: 0, top: 0, width: 800, height: 500}),
        addEventListener: (type, fn) => { events[type] = fn; } };
    const items = { canvas, run: {}, reset: {}, status: {} };
    const context = vm.createContext({
        document: { getElementById: id => items[id] },
        alert: msg => calls.push(msg),
        // Schedule asynchronously, but without the actual 100ms UI delay.
        setTimeout: fn => setImmediate(fn),
        Math,
    });
    const src = fs.readFileSync(path.join(__dirname, '..', 'ACO.html'), 'utf8');
    vm.runInContext(src.match(/<script>([\s\S]*?)<\/script>/)[1], context);
    const inspect = expr => vm.runInContext(expr, context);
    const click = (clientX, clientY) => events.click({clientX, clientY});
    return {items, inspect, click, calls};
}

test('requires two distinct points and calculates a closed finite route', async () => {
    const d = makeDemo();
    await d.items.run.onclick();
    assert.equal(d.calls.length, 1);
    d.click(5, 5);
    d.click(5, 5);
    assert.equal(d.inspect('points.length'), 1);
    d.click(15, 5);
    await d.items.run.onclick();
    assert.equal(d.inspect('bestDistance'), 20);
    assert.equal(d.inspect('new Set(bestPath).size'), 2);
    assert.equal(d.items.run.disabled, false);
});

test('adding a point invalidates the previous run', async () => {
    const d = makeDemo();
    d.click(5, 5); d.click(15, 5);
    await d.items.run.onclick();
    d.click(20, 15);
    assert.equal(d.inspect('bestPath.length'), 0);
    assert.equal(d.inspect('bestDistance'), Infinity);
    await d.items.run.onclick();
    assert.equal(d.inspect('new Set(bestPath).size'), 3);
    assert.ok(Number.isFinite(d.inspect('bestDistance')));
});

test('reset cancels an old asynchronous run without affecting a new run', async () => {
    const d = makeDemo();
    d.click(5, 5); d.click(15, 5);
    const old = d.items.run.onclick();
    assert.equal(d.items.run.disabled, true);
    d.items.reset.onclick();
    d.click(20, 20); d.click(20, 30);
    const current = d.items.run.onclick();
    await old;
    assert.equal(d.inspect('running'), true);
    await current;
    assert.equal(d.inspect('bestDistance'), 20);
    assert.equal(d.items.run.disabled, false);
});
