let i;
function r() {
    return (void 0 === i && (i = void 0 === Intl?.Segmenter ? null : new Intl.Segmenter()), i);
}
n.d(
    t,
    {},
    {
        W: function (e) {
            let t = r();
            if (null == t) return e.length;
            let n = t.segment(e),
                i = 0;
            for (let e of n) i += 1;
            return i;
        },
        p: function (e) {
            let t = r();
            return null == t ? Array.from(e) : Array.from(t.segment(e), (e) => e.segment);
        },
    },
);
