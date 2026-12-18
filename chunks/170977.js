(t(321073), t(393431), t(532706), t(42231), t(232424), t(949626), t(767709), t(65162));
var a = t(235412);
async function o(e) {
    let r = e.getReader(),
        t = [],
        o = 0;
    try {
        for (;;) {
            let { done: e, value: n } = await r.read();
            if (e) break;
            if ((o += n.byteLength) > a.Cu) throw Error("Cap sync attachment is too large.");
            t.push(n);
        }
    } catch (e) {
        try {
            await r.cancel();
        } catch {}
        throw e;
    } finally {
        r.releaseLock();
    }
    let n = new Uint8Array(o),
        i = 0;
    for (let e of t) (n.set(e, i), (i += e.byteLength));
    return n;
}
let n = {
    compress:
        "u" < typeof CompressionStream
            ? void 0
            : (e) => o(new Blob([new Uint8Array(e)]).stream().pipeThrough(new CompressionStream("gzip"))),
    decompress:
        "u" < typeof DecompressionStream
            ? void 0
            : (e) => o(new Blob([new Uint8Array(e)]).stream().pipeThrough(new DecompressionStream("gzip"))),
    hash: async (e) => {
        let r = await crypto.subtle.digest("SHA-256", new Uint8Array(e));
        return Array.from(new Uint8Array(r), (e) => e.toString(16).padStart(2, "0")).join("");
    },
};
t.d(r, {}, { z: n });
