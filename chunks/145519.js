var i = { "./spritesheet-emoji-40.png.js": "617057", "./spritesheet-emoji-48.png.js": "587353" };
function l(e) {
    return n(s(e));
}
function s(e) {
    if (!n.o(i, e)) {
        var t = Error("Cannot find module '" + e + "'");
        throw ((t.code = "MODULE_NOT_FOUND"), t);
    }
    return i[e];
}
((l.keys = () => Object.keys(i)), (l.resolve = s), (e.exports = l), (l.id = 145519));
