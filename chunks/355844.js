a.d(l, { default: () => el });
var s = a(477900),
    t = a(582128),
    i = a(192308),
    n = a(234103),
    r = a(315629),
    d = a(20742),
    o = a(95362),
    c = a(707554),
    u = a(152367),
    x = a(834730),
    m = a(534514),
    h = a(522493),
    f = a(984405),
    p = a(734239),
    v = a(215380),
    j = a(146587);
let b = {
    profile_widget: {
        title: v.default.KSdl8e,
        body: v.default["16yJd1"],
        placeholder: v.default.EHIeGB,
        prefill: v.default["f+cd4r"],
        bullets: [v.default.cxedSL, v.default.WrHO5V, v.default.ycJ3Do],
    },
    app: {
        title: v.default["/pVpCa"],
        body: v.default.kotO1q,
        placeholder: v.default.Ne8jZd,
        prefill: v.default.btK1Ck,
        bullets: [v.default["0cwJX3"], v.default["Y3YHm+"], v.default.eH3q9k],
    },
    bot: {
        title: v.default.yVtKCT,
        body: v.default.NZEhuA,
        placeholder: v.default.HBpObq,
        prefill: v.default["BQ/FJS"],
        bullets: [v.default.PmJlyU, v.default["Xxe65+"], v.default["h8ebC/"]],
    },
    voice_channel: {
        title: v.default.pWK0Ev,
        body: v.default.U3oSGT,
        placeholder: v.default.AzQKnJ,
        prefill: v.default.Nr5B2i,
        bullets: [v.default["nf+QXw"], v.default.JLlEDA, v.default.OkQlBh],
    },
    overlay: {
        title: v.default.x1uCmM,
        body: v.default.hLY28w,
        placeholder: v.default.HENdNZ,
        prefill: v.default.E8DI0L,
        bullets: [v.default["3y+vV3"], v.default["1wrKlB"], v.default.cIHsG9],
    },
    automod: {
        title: v.default["yJe+lV"],
        body: v.default.o6IWKC,
        placeholder: v.default.JrTFEz,
        prefill: v.default.AR3q1A,
        bullets: [v.default.n6eCKV, v.default.F9JYR9, v.default["9MA9QB"]],
    },
    personal: {
        title: v.default.bAWxcH,
        body: v.default.WHVhep,
        placeholder: v.default.vEkenh,
        prefill: v.default.oIRouX,
        bullets: [v.default["0DrghP"], v.default.skGx4Q, v.default.RRVoWR],
    },
    server: {
        title: v.default.G0N35R,
        body: v.default.JMKCxT,
        placeholder: v.default["8NeF2H"],
        prefill: v.default.GwjhRy,
        bullets: [v.default.VWpGcC, v.default.hxJ6rv, v.default.HqodCQ],
    },
};
var g = a(869812);
a(245001);
var C = a(16619),
    N = a(503698),
    y = a.n(N),
    I = a(369606),
    k = a(231483),
    S = a(836480),
    E = a(926268),
    w = a(687966),
    A = a(329177),
    R = a(404778),
    H = a(323384),
    z = a(97808),
    P = a(778712),
    F = a(983851),
    D = a(194261),
    W = a(478016),
    T = a(486020),
    _ = a(196350),
    V = a(966699),
    G = a(293657),
    M = a(937964);
let J = [
        { label: "M", date: "11", active: !1, dot: !1 },
        { label: "T", date: "12", active: !1, dot: !1 },
        { label: "W", date: "13", active: !1, dot: !1 },
        { label: "T", date: "14", active: !1, dot: !1 },
        { label: "F", date: "15", active: !0, dot: !0 },
        { label: "S", date: "16", active: !1, dot: !1 },
        { label: "S", date: "17", active: !1, dot: !0 },
    ],
    L = [
        { id: "desk", avatarIdx: 3, speaking: !1, seatClass: "voiceSeatDesk" },
        { id: "sofa-left", avatarIdx: 0, speaking: !0, seatClass: "voiceSeatSofaLeft" },
        { id: "sofa-right", avatarIdx: 1, speaking: !1, seatClass: "voiceSeatSofaRight" },
        { id: "chair", avatarIdx: 4, speaking: !0, seatClass: "voiceSeatChair" },
        { id: "ottoman", avatarIdx: 2, speaking: !1, seatClass: "voiceSeatOttoman" },
    ],
    B = [!0, !0, !0, !0, !0, !1, !1];
function K() {
    let e = [
        {
            title: j.intl.string(v.default.M3UVwN),
            sub: j.intl.string(v.default.T9K5VP),
            Icon: I.TrophyIcon,
            toneClass: G.gameThumbCritical,
        },
        {
            title: j.intl.string(v.default["mI9/U2"]),
            sub: j.intl.string(v.default.gCIfeC),
            Icon: k.ShieldIcon,
            toneClass: G.gameThumbWarning,
        },
        {
            title: j.intl.string(v.default.O5Z3og),
            sub: j.intl.string(v.default.kdgxwM),
            Icon: S.CompassIcon,
            toneClass: G.gameThumbInfo,
        },
        {
            title: j.intl.string(v.default.WdRpzS),
            sub: j.intl.string(v.default["1Sfx+V"]),
            Icon: E.HeartIcon,
            toneClass: G.gameThumbPositive,
        },
    ];
    return (0, s.jsxs)("div", {
        className: G.profileWidget,
        "aria-hidden": !0,
        children: [
            (0, s.jsxs)("div", {
                className: G.spreadRow,
                children: [
                    (0, s.jsxs)("span", {
                        className: G.inlineRow,
                        children: [
                            (0, s.jsx)(w.GameControllerIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: G.subtleIcon,
                            }),
                            (0, s.jsx)(x.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "text-strong",
                                lineClamp: 1,
                                children: j.intl.string(v.default["9OqYbA"]),
                            }),
                        ],
                    }),
                    (0, s.jsxs)("span", {
                        className: G.pill,
                        children: [
                            (0, s.jsx)("span", { className: G.liveDot }),
                            (0, s.jsx)(x.E, {
                                tag: "span",
                                variant: "body-xs/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: j.intl.string(v.default["6FA0Ci"]),
                            }),
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: G.profileHero,
                children: [
                    (0, s.jsxs)("div", {
                        className: G.profileHeroCopy,
                        children: [
                            (0, s.jsx)(x.E, {
                                variant: "body-lg/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: j.intl.string(v.default["3XX5Im"]),
                            }),
                            (0, s.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: j.intl.string(v.default["nXM+iR"]),
                            }),
                        ],
                    }),
                    (0, s.jsx)("span", {
                        className: G.profileCover,
                        children: (0, s.jsx)(A.CrownIcon, { size: "md", color: "currentColor" }),
                    }),
                ],
            }),
            (0, s.jsx)(R.c, {}),
            (0, s.jsx)("div", {
                className: G.profileGrid,
                children: e.map((e) => {
                    let { title: l, sub: a, Icon: t, toneClass: i } = e;
                    return (0, s.jsxs)(
                        "div",
                        {
                            className: G.gameItem,
                            children: [
                                (0, s.jsx)("span", {
                                    className: y()(G.gameThumb, i),
                                    children: (0, s.jsx)(t, { size: "xs", color: "currentColor" }),
                                }),
                                (0, s.jsxs)("div", {
                                    className: G.gameMeta,
                                    children: [
                                        (0, s.jsx)(x.E, {
                                            variant: "body-xs/medium",
                                            color: "text-strong",
                                            lineClamp: 1,
                                            children: l,
                                        }),
                                        (0, s.jsx)(x.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            lineClamp: 1,
                                            children: a,
                                        }),
                                    ],
                                }),
                            ],
                        },
                        l,
                    );
                }),
            }),
        ],
    });
}
function Z() {
    return (0, s.jsxs)("div", {
        className: G.scene,
        "aria-hidden": !0,
        children: [
            (0, s.jsxs)("div", {
                className: G.appHeader,
                children: [
                    (0, s.jsxs)("span", {
                        className: G.inlineRow,
                        children: [
                            (0, s.jsx)(H.AppsIcon, { size: "xs", color: "currentColor", className: G.subtleIcon }),
                            (0, s.jsx)(x.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: j.intl.string(v.default.a3oCRp),
                            }),
                        ],
                    }),
                    (0, s.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: j.intl.string(v.default.SeKZ5u),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: G.appBody,
                children: [
                    (0, s.jsx)("div", {
                        className: G.calendarWeek,
                        children: J.map((e) =>
                            (0, s.jsxs)(
                                "div",
                                {
                                    className: y()(G.calendarDay, { [G.calendarDayActive]: e.active }),
                                    children: [
                                        (0, s.jsx)(x.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            children: e.label,
                                        }),
                                        (0, s.jsx)(x.E, {
                                            variant: "body-xs/semibold",
                                            color: e.active ? "text-strong" : "text-subtle",
                                            children: e.date,
                                        }),
                                        (0, s.jsx)("span", { className: e.dot ? G.eventDot : G.eventDotSpacer }),
                                    ],
                                },
                                e.date,
                            ),
                        ),
                    }),
                    (0, s.jsxs)("div", {
                        className: G.eventList,
                        children: [
                            (0, s.jsxs)("div", {
                                className: G.eventRow,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: G.eventInfo,
                                        children: [
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/normal",
                                                color: "text-muted",
                                                lineClamp: 1,
                                                children: j.intl.string(v.default.BNS3zG),
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: j.intl.string(v.default.Z4xzQt),
                                            }),
                                        ],
                                    }),
                                    (0, s.jsxs)("div", {
                                        className: G.avatarStack,
                                        children: [
                                            (0, s.jsx)(z.eu, {
                                                src: (0, T.AE)(void 0, "0"),
                                                size: P._3.SIZE_16,
                                                "aria-hidden": !0,
                                            }),
                                            (0, s.jsx)(z.eu, {
                                                src: (0, T.AE)(void 0, "1"),
                                                size: P._3.SIZE_16,
                                                "aria-hidden": !0,
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/normal",
                                                color: "text-subtle",
                                                children: j.intl.string(v.default["UjuY5+"]),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: G.eventRow,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: G.eventInfo,
                                        children: [
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/normal",
                                                color: "text-muted",
                                                lineClamp: 1,
                                                children: j.intl.string(v.default.jCh3RN),
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: j.intl.string(v.default.Huh5NL),
                                            }),
                                        ],
                                    }),
                                    (0, s.jsxs)("div", {
                                        className: G.avatarStack,
                                        children: [
                                            (0, s.jsx)(z.eu, {
                                                src: (0, T.AE)(void 0, "2"),
                                                size: P._3.SIZE_16,
                                                "aria-hidden": !0,
                                            }),
                                            (0, s.jsx)(z.eu, {
                                                src: (0, T.AE)(void 0, "3"),
                                                size: P._3.SIZE_16,
                                                "aria-hidden": !0,
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/normal",
                                                color: "text-subtle",
                                                children: j.intl.string(v.default["1vMGCb"]),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function O() {
    let e = t.useMemo(
        () => [
            { kind: "command", user: j.intl.string(v.default.OLzv4R), bot: j.intl.string(v.default.W7Fy0K) },
            { kind: "event", user: "", bot: j.intl.string(v.default["4tifyk"]) },
        ],
        [],
    );
    return (0, s.jsx)("div", {
        className: G.sceneWrap,
        inert: !0,
        "aria-hidden": !0,
        children: (0, s.jsx)(V.A, { projectId: "", exchanges: e }),
    });
}
function X() {
    return (0, s.jsxs)("div", {
        className: G.voiceScene,
        "aria-hidden": !0,
        children: [
            (0, s.jsx)("img", { className: G.overlayBg, src: "/assets/ea493503bf99eb0f.webp", alt: "" }),
            (0, s.jsx)("div", {
                className: G.voiceRoomHud,
                children: (0, s.jsxs)("span", {
                    className: G.voiceHudPill,
                    children: [
                        (0, s.jsx)(F.VoiceNormalIcon, { size: "xs", color: "currentColor", className: G.positiveIcon }),
                        (0, s.jsx)(x.E, {
                            tag: "span",
                            variant: "body-xs/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: j.intl.string(v.default.rwJmw7),
                        }),
                    ],
                }),
            }),
            L.map((e) =>
                (0, s.jsx)(
                    "div",
                    {
                        className: y()(G.voiceSeat, G[e.seatClass]),
                        children: (0, s.jsx)("img", {
                            className: y()(G.voiceAvatar, { [G.voiceAvatarSpeaking]: e.speaking }),
                            src: (0, T.AE)(void 0, String(e.avatarIdx)),
                            alt: "",
                        }),
                    },
                    e.id,
                ),
            ),
        ],
    });
}
function Q() {
    return (0, s.jsxs)("div", {
        className: G.overlayScene,
        "aria-hidden": !0,
        children: [
            (0, s.jsx)("img", { className: G.overlayBg, src: M, alt: "" }),
            (0, s.jsx)("div", { className: G.overlayScrim }),
            (0, s.jsxs)("div", {
                className: G.overlayHudCard,
                children: [
                    (0, s.jsxs)("div", {
                        className: G.spreadRow,
                        children: [
                            (0, s.jsxs)("span", {
                                className: G.inlineRow,
                                children: [
                                    (0, s.jsx)(w.GameControllerIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: G.brandIcon,
                                    }),
                                    (0, s.jsx)(x.E, {
                                        tag: "span",
                                        variant: "body-xs/semibold",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: j.intl.string(v.default["5W4UKF"]),
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("span", {
                                className: G.pill,
                                children: [
                                    (0, s.jsx)("span", { className: G.liveDot }),
                                    (0, s.jsx)(x.E, {
                                        tag: "span",
                                        variant: "body-xs/medium",
                                        color: "text-subtle",
                                        children: j.intl.string(v.default.i4Rwkj),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, s.jsx)(x.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: j.intl.string(v.default.gMSF00),
                    }),
                    (0, s.jsx)(x.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 2,
                        children: j.intl.string(v.default.SLmIP0),
                    }),
                ],
            }),
        ],
    });
}
function q() {
    let e = t.useMemo(
        () => ({
            rule_name: j.intl.string(v.default.xFLhLc),
            examples: [
                { outcome: "block", content: j.intl.string(v.default.rs67Cj), reason: j.intl.string(v.default.A6lnlJ) },
                {
                    outcome: "allow",
                    content: j.intl.string(v.default["9qbVLT"]),
                    reason: j.intl.string(v.default.ljS39A),
                },
            ],
        }),
        [],
    );
    return (0, s.jsx)("div", {
        className: G.sceneWrap,
        inert: !0,
        "aria-hidden": !0,
        children: (0, s.jsx)(_.A, { automod: e }),
    });
}
function U() {
    return (0, s.jsxs)("div", {
        className: G.scene,
        "aria-hidden": !0,
        children: [
            (0, s.jsxs)("div", {
                className: G.appHeader,
                children: [
                    (0, s.jsxs)("span", {
                        className: G.inlineRow,
                        children: [
                            (0, s.jsx)(D.LockIcon, { size: "xs", color: "currentColor", className: G.subtleIcon }),
                            (0, s.jsx)(x.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: j.intl.string(v.default.OS896p),
                            }),
                        ],
                    }),
                    (0, s.jsx)("span", {
                        className: G.pill,
                        children: (0, s.jsx)(x.E, {
                            tag: "span",
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: j.intl.string(v.default.lHV4at),
                        }),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: G.personalBody,
                children: [
                    (0, s.jsx)("div", {
                        className: G.spreadRow,
                        children: (0, s.jsx)(x.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: j.intl.string(v.default.IHxow9),
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: G.streakDots,
                        children: B.map((e, l) =>
                            (0, s.jsx)("span", { className: y()(G.streakDot, { [G.streakDotDone]: e }) }, l),
                        ),
                    }),
                    (0, s.jsxs)("div", {
                        className: G.checklist,
                        children: [
                            (0, s.jsxs)("div", {
                                className: G.checkRow,
                                children: [
                                    (0, s.jsx)("span", {
                                        className: G.checkboxChecked,
                                        children: (0, s.jsx)(W.CheckmarkSmallIcon, {
                                            size: "xxs",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 1,
                                        children: j.intl.string(v.default.xvnead),
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: G.checkRow,
                                children: [
                                    (0, s.jsx)("span", {
                                        className: G.checkboxChecked,
                                        children: (0, s.jsx)(W.CheckmarkSmallIcon, {
                                            size: "xxs",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 1,
                                        children: j.intl.string(v.default.mZpHXp),
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: G.checkRow,
                                children: [
                                    (0, s.jsx)("span", { className: G.checkboxEmpty }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-xs/medium",
                                        color: "text-strong",
                                        lineClamp: 1,
                                        children: j.intl.string(v.default.OLwGws),
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Y(e) {
    let { surface: l } = e;
    switch (l) {
        case "profile_widget":
            return (0, s.jsx)(K, {});
        case "app":
        case "server":
            return (0, s.jsx)(Z, {});
        case "bot":
            return (0, s.jsx)(O, {});
        case "voice_channel":
            return (0, s.jsx)(X, {});
        case "overlay":
            return (0, s.jsx)(Q, {});
        case "automod":
            return (0, s.jsx)(q, {});
        case "personal":
            return (0, s.jsx)(U, {});
    }
}
function $(e) {
    let { surface: l } = e,
        a = b[l];
    return (0, s.jsxs)("div", {
        className: G.card,
        children: [
            (0, s.jsx)(Y, { surface: l }),
            (0, s.jsxs)("div", {
                className: G.details,
                children: [
                    (0, s.jsx)(x.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        children: j.intl.string(v.default.pZc225),
                    }),
                    (0, s.jsx)("ul", {
                        className: G.bullets,
                        children: a.bullets.map((e, l) =>
                            (0, s.jsxs)(
                                "li",
                                {
                                    className: G.bullet,
                                    children: [
                                        (0, s.jsx)("span", {
                                            className: G.bulletIcon,
                                            "aria-hidden": !0,
                                            children: (0, s.jsx)(W.CheckmarkSmallIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                            }),
                                        }),
                                        (0, s.jsx)(x.E, {
                                            variant: "body-sm/normal",
                                            color: "text-default",
                                            children: j.intl.string(e),
                                        }),
                                    ],
                                },
                                l,
                            ),
                        ),
                    }),
                ],
            }),
        ],
    });
}
var ee = a(430775);
function el(e) {
    var l;
    let { transitionState: a, onClose: N, target: y } = e,
        I = b[y.surface],
        k = j.intl.formatToPlainString(I.title, { surfaceHook: (e) => e }).replace(/\n/g, " "),
        {
            target: S,
            guilds: E,
            canChangeTarget: w,
            effectiveGuildId: A,
            setTarget: R,
        } = (function (e, l) {
            let a = "profile_widget" === e.surface || "personal" === e.surface,
                s = (0, C.z9)(l),
                i = `${e.surface}:${e.guildId ?? ""}`,
                [n, r] = t.useState(null),
                d = n?.key === i ? n.target : null,
                o = t.useCallback(
                    (e) => {
                        r({ key: i, target: e });
                    },
                    [i],
                );
            if (a) return { target: "user", guilds: [], canChangeTarget: !1, effectiveGuildId: null, setTarget: o };
            let c =
                    null != e.guildId && (0, g.l)(s, e.guildId)
                        ? e.guildId
                        : "overlay" === e.surface || 0 === s.length
                          ? "user"
                          : null,
                u = null != d && ("user" === d || (0, g.l)(s, d)) ? d : c;
            return {
                target: u,
                guilds: s,
                canChangeTarget: s.length > 0,
                effectiveGuildId: null != u && "user" !== u ? u : null,
                setTarget: o,
            };
        })(y, "ConjureContextualComposerModal"),
        [H, z] = t.useState(null),
        { promptBoxProps: P, importInput: F } = (0, p.A)(A, i.s7, {
            initialPrompt: ((l = y.surface), `${j.intl.string(b[l].prefill)} `),
        }),
        D = t.useCallback(
            (e) => {
                (R(e), z(null));
            },
            [R],
        ),
        W = t.useCallback(() => {
            null == S ? z(j.intl.string(v.default["5WxaFS"])) : (z(null), P.onSubmit());
        }, [P, S]),
        T = t.useCallback(() => {
            null == S ? z(j.intl.string(v.default["5WxaFS"])) : (z(null), P.onImport());
        }, [P, S]),
        _ = t.useCallback(
            (e, l) => {
                null == S ? z(j.intl.string(v.default["5WxaFS"])) : (z(null), P.onImportFile?.(e, l));
            },
            [P, S],
        ),
        V = (0, s.jsx)(f.A, {
            target: S,
            guilds: E,
            onChange: w ? D : void 0,
            placeholder: j.intl.string(v.default.BRveuj),
        });
    return (0, s.jsx)(n.d, {
        transitionState: a,
        onClose: N,
        "aria-label": k,
        size: "xl",
        children: (0, s.jsxs)("div", {
            className: ee.DA,
            children: [
                (0, s.jsx)(r.h, { color: "blue", className: ee.D7, "aria-hidden": !0 }),
                (0, s.jsx)("div", { className: ee.XV, children: (0, s.jsx)(d.s_, { shouldColorMix: !0 }) }),
                (0, s.jsx)(o.Ip, {
                    className: ee.XG,
                    children: (0, s.jsx)("div", {
                        className: ee.Qs,
                        children: (0, s.jsxs)(c.F, {
                            component: (0, s.jsxs)("div", {
                                className: ee.wx,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: ee.wk,
                                        children: [
                                            (0, s.jsx)(u.MagicWandIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                "aria-hidden": !0,
                                            }),
                                            (0, s.jsx)(x.E, {
                                                tag: "span",
                                                variant: "body-sm/semibold",
                                                color: "text-strong",
                                                children: j.intl.string(v.default.uk6jhJ),
                                            }),
                                        ],
                                    }),
                                    (0, s.jsx)(m.D, {
                                        variant: "nitro-md",
                                        color: "text-subtle",
                                        className: ee.DD,
                                        children: j.intl.format(I.title, {
                                            surfaceHook: (e, l) =>
                                                (0, s.jsx)("span", { className: ee.Fp, children: e }, l),
                                        }),
                                    }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-md/normal",
                                        color: "text-default",
                                        className: ee.h_,
                                        children: j.intl.string(I.body),
                                    }),
                                ],
                            }),
                            children: [
                                (0, s.jsxs)("div", {
                                    children: [
                                        (0, s.jsx)(h.A, {
                                            ...P,
                                            onSubmit: W,
                                            onImport: T,
                                            onImportFile: _,
                                            error: H ?? P.error,
                                            variant: "serverHome",
                                            placeholder: j.intl.string(I.placeholder),
                                            targetPicker: V,
                                            autoFocus: !0,
                                            clearable: !0,
                                        }),
                                        F,
                                    ],
                                }),
                                (0, s.jsx)($, { surface: y.surface }),
                            ],
                        }),
                    }),
                }),
            ],
        }),
    });
}
