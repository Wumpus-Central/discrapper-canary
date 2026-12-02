var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.strict =
        t.casual =
        t.Weekday =
        t.Meridiem =
        t.ReferenceWithTimezone =
        t.ParsingComponents =
        t.ParsingResult =
        t.Chrono =
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = T),
    (t.createConfiguration = S));
let i = r(550550),
    a = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return a.Chrono;
    },
});
let o = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return o.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return o.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return o.ReferenceWithTimezone;
        },
    }));
let s = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return s.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return s.Weekday;
        },
    }));
let l = n(r(463791)),
    u = n(r(73939)),
    c = n(r(617139)),
    d = n(r(913866)),
    f = n(r(629929)),
    p = n(r(116729)),
    h = n(r(64236)),
    m = n(r(48393)),
    g = n(r(537371)),
    y = n(r(309084)),
    v = n(r(378105)),
    b = n(r(754634)),
    w = n(r(619846)),
    _ = n(r(763423)),
    E = n(r(232585)),
    C = n(r(224137)),
    x = n(r(318106));
function T(e = !0) {
    let t = S(!1, e);
    return (
        t.parsers.unshift(new c.default()),
        t.parsers.unshift(new d.default()),
        t.parsers.unshift(new w.default()),
        t.parsers.unshift(new g.default()),
        t.parsers.unshift(new E.default()),
        t.parsers.unshift(new _.default()),
        t
    );
}
function S(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [
                new f.default(t),
                new p.default(),
                new m.default(),
                new g.default(),
                new h.default(),
                new b.default(),
                new y.default(),
                new v.default(e),
                new C.default(e),
                new x.default(e),
            ],
            refiners: [new u.default(), new l.default()],
        },
        e,
    );
}
((t.casual = new a.Chrono(T())), (t.strict = new a.Chrono(S(!0))));
