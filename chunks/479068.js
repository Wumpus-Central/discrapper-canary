var i = n(536637),
    r = n.n(i);
let a = [
    "h:mm:ssa",
    "h:mm:ss a",
    "H:mm:ss",
    "HH:mm:ss",
    "H.mm.ss",
    "HH.mm.ss",
    "h:mma",
    "h:mm a",
    "H:mm",
    "HH:mm",
    "H.mm",
    "HH.mm",
    "Hmm",
    "HHmm",
    "H:",
    "HH:",
    "H:m",
    "HH:m",
    "hmma",
    "ha",
    "h a",
    "H",
    "HH",
    "LT",
    "LTS",
];
function s(e) {
    let t = n(858197),
        i = e.toLowerCase();
    if ("en" === i || "en-us" === i) return t.en;
    if ("en-gb" === i) return t.en.GB;
    if ("de" === i) return t.de;
    if ("fr" === i) return t.fr;
    if ("ja" === i) return t.ja;
    else if ("nl" === i) return t.nl;
    else if ("ru" === i) return t.ru;
    else if ("it" === i) return t.it;
    else if ("uk" === i) return t.uk;
    else if ("zh-cn" === i) return t.zh.hans;
    else if ("zh-tw" === i) return t.zh.hant;
    else if ("sv" === i || i.startsWith("sv-")) return t.sv;
    else if ("pt" === i || i.startsWith("pt-")) return t.pt;
    else if ("es" === i || i.startsWith("es-")) return t.es;
    else return null;
}
function l(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        i = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : r().locale(),
                i = e.trim();
            if ("" === i) return;
            let [l] = s(n)?.parse(i, t.toDate()) ?? [];
            if (null != l && l.text === i && null == l.end) {
                let { start: e } = l,
                    n = ["day", "month", "year", "weekday"].some((t) => e.isCertain(t));
                if (!e.isCertain("hour") || n) return;
                let i = e.isCertain("second");
                return {
                    time: r().utc({
                        year: t.year(),
                        month: t.month(),
                        date: t.date(),
                        hour: e.get("hour"),
                        minute: e.get("minute") ?? 0,
                        second: i ? (e.get("second") ?? 0) : 0,
                    }),
                    hasSeconds: i,
                };
            }
            let o = a.map((e) => `YYYY-MM-DD ${e}`),
                d = r().utc(`${t.format("YYYY-MM-DD")} ${i}`, o, !0),
                [, , , c] = d.parsingFlags().parsedDateParts;
            if (!d.isValid() || c === r().duration(1, "day").asHours()) return;
            let u = d.creationData().format;
            return { time: d, hasSeconds: "string" == typeof u && u.includes("s") };
        })(t, e);
    if (null == i) return;
    let { time: l } = i;
    if ((n || l.second(0), e.format("HH:mm:ss") === l.format("HH:mm:ss"))) return e.clone();
    let o = r()(`${e.format("YYYY-MM-DD")} ${l.format("HH:mm:ss")}`, "YYYY-MM-DD HH:mm:ss", !0);
    if (o.isValid() && o.format("HH:mm:ss") === l.format("HH:mm:ss")) return o;
}
let o = ["H", "HH", "Hmm", "HHmm", "H:", "HH:", "H:m", "HH:m", "H:mm", "HH:mm"];
n.d(
    t,
    {},
    {
        do: s,
        xv: a,
        yI: function (e, t, n, i) {
            let a,
                s = r().utc(t.trim(), o, !0),
                [, , , d] = s.parsingFlags().parsedDateParts;
            if (i && s.isValid() && null != d && d <= 12) {
                let t = s.hour() % 12;
                a = [t, t + 12].flatMap((t) => {
                    let i = l(e, s.clone().hour(t).format("HH:mm"), n);
                    return null == i ? [] : [i];
                });
            } else {
                let i = l(e, t, n);
                a = null == i ? [] : [i];
            }
            let c = n ? "second" : "minute",
                u = a.find((t) => t.isSameOrAfter(e, c)) ?? a[0];
            return { times: a, preferred: u };
        },
    },
);
