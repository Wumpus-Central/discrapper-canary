let l =
        /[\0-\x1f\x7f-\x9f\xad\u034f\u061c\u115f\u1160\u17b4\u180b-\u180e\u200b\u200c\u200e\u200f\u202a-\u202f\u2060-\u206f\u2800\u3164\ufa70-\ufad9\ufeff\uffa0\ufff0-\uffff\u{1bca0}-\u{1bca3}\u{1d173}-\u{1d17a}\u{e0000}-\u{effff}]/gu,
    a = /[\x20\xa0\u1680\u2000-\u200a\u2028\u2029\u205f\u3000~-]+/g,
    u = /[\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g;
function r(e) {
    return e.replace(a, "-").replace(/^-+/, "").replace(/-+$/, "").replace(u, "").toLowerCase();
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = r(e.replace(l, ""));
            return "" === n ? "" : r(n);
        },
    },
);
