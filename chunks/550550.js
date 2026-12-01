var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.includeCommonConfiguration = function (e, t = !1) {
        return (
            e.parsers.unshift(new u.default()),
            e.refiners.unshift(new c.default()),
            e.refiners.unshift(new a.default()),
            e.refiners.unshift(new o.default()),
            e.refiners.push(new i.default()),
            e.refiners.push(new o.default()),
            e.refiners.push(new s.default()),
            e.refiners.push(new l.default(t)),
            e
        );
    }));
let i = n(r(833418)),
    a = n(r(888234)),
    o = n(r(913912)),
    s = n(r(535550)),
    l = n(r(939214)),
    u = n(r(886217)),
    c = n(r(6310));
