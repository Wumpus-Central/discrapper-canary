let n = r(221180);
class i extends Error {
    constructor(e) {
        (super(e), (this.name = "TimeoutError"));
    }
}
let a = (e, t, r) =>
    new Promise((a, o) => {
        if ("number" != typeof t || t < 0) throw TypeError("Expected `milliseconds` to be a positive number");
        if (1 / 0 === t) return void a(e);
        let s = setTimeout(() => {
            if ("function" == typeof r) {
                try {
                    a(r());
                } catch (e) {
                    o(e);
                }
                return;
            }
            let n = "string" == typeof r ? r : `Promise timed out after ${t} milliseconds`,
                s = r instanceof Error ? r : new i(n);
            ("function" == typeof e.cancel && e.cancel(), o(s));
        }, t);
        n(e.then(a, o), () => {
            clearTimeout(s);
        });
    });
((e.exports = a), (e.exports.default = a), (e.exports.TimeoutError = i));
