n.d(t, { Jc: () => c, bS: () => C, $2: () => A, ZK: () => h });
var i = n(287809),
    r = n(357878),
    l = n(945810),
    s = n(475577);
function a(e, t) {
    return {
        labId: e,
        experiment: (0, l.mj)({
            name: t,
            kind: "user",
            defaultConfig: { enabled: !1 },
            variations: { 1: { enabled: !0 } },
        }),
        isTreatment: (e) => e.enabled,
    };
}
let o = [
        {
            ...a("test-image", "2026-12-labs-test"),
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
            ...a("test-long-copy", "2026-11-labs-test-long-copy"),
            content: {
                name: s.default.DJFf84,
                description: s.default.lWLqMp,
                changes: s.default.nDFUWV,
                details: s.default["032RyX"],
                platforms: ["desktop"],
            },
        },
    ],
    c = o,
    u = new Set(c.map((e) => e.labId)),
    d = new Set(o.map((e) => e.labId));
function h(e) {
    return !!u.has(e) && (!d.has(e) || (i.default.getCurrentUser()?.isStaff() ?? !1));
}
let C = new Set();
function A(e) {
    return c.find((t) => t.labId === e)?.feedbackPrompt ?? r.j2;
}
