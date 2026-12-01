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
    (t.createCasualConfiguration = w),
    (t.createConfiguration = _));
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
let l = n(r(629929)),
    u = n(r(886217)),
    c = n(r(229847)),
    d = n(r(363170)),
    f = n(r(383263)),
    p = n(r(675807)),
    h = n(r(863267)),
    m = n(r(671021)),
    g = n(r(641140)),
    y = n(r(272930)),
    v = n(r(546624)),
    b = n(r(899587));
function w(e = !0) {
    let t = _(!1, e);
    return (
        t.parsers.unshift(new g.default()), t.parsers.unshift(new m.default()), t.parsers.unshift(new v.default()), t
    );
}
function _(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [
                new u.default(),
                new l.default(t),
                new c.default(),
                new f.default(),
                new y.default(),
                new d.default(),
                new b.default(),
            ],
            refiners: [new p.default(), new h.default()],
        },
        e,
    );
}
((t.casual = new a.Chrono(w())), (t.strict = new a.Chrono(_(!0))));
