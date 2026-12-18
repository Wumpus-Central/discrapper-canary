n.d(t, { Jc: () => o, bS: () => h, ZK: () => u });
var i = n(287809),
    r = n(945810),
    s = n(254149);
function l(e, t) {
    return {
        labId: e,
        experiment: (0, r.mj)({
            name: t,
            kind: "user",
            defaultConfig: { enabled: !1 },
            variations: { 1: { enabled: !0 } },
        }),
        isTreatment: (e) => e.enabled,
    };
}
let a = [
        {
            ...l("test-image", "2026-12-labs-test"),
            content: {
                name: s.default.xRffm6,
                description: s.default.VRqob5,
                visual: {
                    type: "image",
                    src: "/assets/c4f8ec4ece516f03.png",
                    alt: s.default.ipB042,
                    caption: s.default["k2/+lR"],
                },
                changes: s.default.zmk81A,
                learnMoreUrl: "https://support.discord.com",
                details: s.default["z8EBS/"],
                platforms: ["desktop"],
            },
        },
        {
            ...l("test-long-copy", "2026-11-labs-test-long-copy"),
            content: {
                name: s.default.DJFf84,
                description: s.default.lWLqMp,
                changes: s.default.nDFUWV,
                details: s.default["032RyX"],
                platforms: ["desktop"],
            },
        },
    ],
    o = a,
    c = new Set(o.map((e) => e.labId)),
    d = new Set(a.map((e) => e.labId));
function u(e) {
    return !!c.has(e) && (!d.has(e) || (i.default.getCurrentUser()?.isStaff() ?? !1));
}
let h = new Set();
