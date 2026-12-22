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
    (t.createCasualConfiguration = h),
    (t.createConfiguration = m));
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
    c = n(r(638186)),
    d = n(r(955818)),
    f = n(r(971945)),
    p = n(r(544245));
function h(e = !0) {
    let t = m(!1, e);
    return (t.parsers.unshift(new p.default()), t);
}
function m(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [new u.default(), new l.default(t), new d.default(), new c.default(), new f.default()],
            refiners: [],
        },
        e,
    );
}
((t.casual = new a.Chrono(h())), (t.strict = new a.Chrono(m(!0))));
