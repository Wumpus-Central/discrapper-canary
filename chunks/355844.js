a.d(l, { default: () => ea });
var s = a(477900),
    t = a(582128),
    n = a(192308),
    i = a(234103),
    r = a(315629),
    d = a(20742),
    o = a(95362),
    c = a(707554),
    u = a(152367),
    x = a(834730),
    m = a(534514),
    h = a(522493),
    v = a(984405),
    p = a(734239),
    j = a(526767),
    f = a(215380);
let b = {
    profile_widget: {
        title: f.default.KSdl8e,
        body: f.default["16yJd1"],
        placeholder: f.default.EHIeGB,
        bullets: [f.default.cxedSL, f.default.WrHO5V, f.default.ycJ3Do],
        composePrompt: j.aq,
    },
    app: {
        title: f.default["/pVpCa"],
        body: f.default.kotO1q,
        placeholder: f.default.Ne8jZd,
        bullets: [f.default["0cwJX3"], f.default["Y3YHm+"], f.default.eH3q9k],
    },
    bot: {
        title: f.default.yVtKCT,
        body: f.default.NZEhuA,
        placeholder: f.default.HBpObq,
        bullets: [f.default.PmJlyU, f.default["Xxe65+"], f.default["h8ebC/"]],
    },
    voice_channel: {
        title: f.default.pWK0Ev,
        body: f.default.U3oSGT,
        placeholder: f.default.AzQKnJ,
        bullets: [f.default["nf+QXw"], f.default.JLlEDA, f.default.OkQlBh],
    },
    overlay: {
        title: f.default.x1uCmM,
        body: f.default.hLY28w,
        placeholder: f.default.HENdNZ,
        bullets: [f.default["3y+vV3"], f.default["1wrKlB"], f.default.cIHsG9],
    },
    automod: {
        title: f.default["yJe+lV"],
        body: f.default.o6IWKC,
        placeholder: f.default.JrTFEz,
        bullets: [f.default.n6eCKV, f.default.F9JYR9, f.default["9MA9QB"]],
    },
    personal: {
        title: f.default.bAWxcH,
        body: f.default.WHVhep,
        placeholder: f.default.vEkenh,
        bullets: [f.default["0DrghP"], f.default.skGx4Q, f.default.RRVoWR],
    },
    server: {
        title: f.default.G0N35R,
        body: f.default.JMKCxT,
        placeholder: f.default["8NeF2H"],
        bullets: [f.default.VWpGcC, f.default.hxJ6rv, f.default.HqodCQ],
    },
};
var g = a(869812);
a(245001);
var C = a(16619),
    N = a(503698),
    y = a.n(N),
    k = a(369606),
    I = a(231483),
    S = a(836480),
    E = a(926268),
    w = a(687966),
    A = a(329177),
    H = a(404778),
    R = a(323384),
    z = a(97808),
    P = a(778712),
    F = a(983851),
    W = a(194261),
    D = a(478016),
    T = a(486020),
    _ = a(196350),
    V = a(966699),
    M = a(146587),
    G = a(293657),
    J = a(937964);
let L = [
        { label: "M", date: "11", active: !1, dot: !1 },
        { label: "T", date: "12", active: !1, dot: !1 },
        { label: "W", date: "13", active: !1, dot: !1 },
        { label: "T", date: "14", active: !1, dot: !1 },
        { label: "F", date: "15", active: !0, dot: !0 },
        { label: "S", date: "16", active: !1, dot: !1 },
        { label: "S", date: "17", active: !1, dot: !0 },
    ],
    K = [
        { id: "desk", avatarIdx: 3, speaking: !1, seatClass: "voiceSeatDesk" },
        { id: "sofa-left", avatarIdx: 0, speaking: !0, seatClass: "voiceSeatSofaLeft" },
        { id: "sofa-right", avatarIdx: 1, speaking: !1, seatClass: "voiceSeatSofaRight" },
        { id: "chair", avatarIdx: 4, speaking: !0, seatClass: "voiceSeatChair" },
        { id: "ottoman", avatarIdx: 2, speaking: !1, seatClass: "voiceSeatOttoman" },
    ],
    Z = [!0, !0, !0, !0, !0, !1, !1];
function B() {
    let e = [
        {
            title: M.intl.string(f.default.M3UVwN),
            sub: M.intl.string(f.default.T9K5VP),
            Icon: k.TrophyIcon,
            toneClass: G.gameThumbCritical,
        },
        {
            title: M.intl.string(f.default["mI9/U2"]),
            sub: M.intl.string(f.default.gCIfeC),
            Icon: I.ShieldIcon,
            toneClass: G.gameThumbWarning,
        },
        {
            title: M.intl.string(f.default.O5Z3og),
            sub: M.intl.string(f.default.kdgxwM),
            Icon: S.CompassIcon,
            toneClass: G.gameThumbInfo,
        },
        {
            title: M.intl.string(f.default.WdRpzS),
            sub: M.intl.string(f.default["1Sfx+V"]),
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
                                children: M.intl.string(f.default["9OqYbA"]),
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
                                children: M.intl.string(f.default["6FA0Ci"]),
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
                                children: M.intl.string(f.default["3XX5Im"]),
                            }),
                            (0, s.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: M.intl.string(f.default["nXM+iR"]),
                            }),
                        ],
                    }),
                    (0, s.jsx)("span", {
                        className: G.profileCover,
                        children: (0, s.jsx)(A.CrownIcon, { size: "md", color: "currentColor" }),
                    }),
                ],
            }),
            (0, s.jsx)(H.c, {}),
            (0, s.jsx)("div", {
                className: G.profileGrid,
                children: e.map((e) => {
                    let { title: l, sub: a, Icon: t, toneClass: n } = e;
                    return (0, s.jsxs)(
                        "div",
                        {
                            className: G.gameItem,
                            children: [
                                (0, s.jsx)("span", {
                                    className: y()(G.gameThumb, n),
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
function O() {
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
                            (0, s.jsx)(R.AppsIcon, { size: "xs", color: "currentColor", className: G.subtleIcon }),
                            (0, s.jsx)(x.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: M.intl.string(f.default.a3oCRp),
                            }),
                        ],
                    }),
                    (0, s.jsx)(x.E, {
                        tag: "span",
                        variant: "body-xs/medium",
                        color: "text-subtle",
                        lineClamp: 1,
                        children: M.intl.string(f.default.SeKZ5u),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: G.appBody,
                children: [
                    (0, s.jsx)("div", {
                        className: G.calendarWeek,
                        children: L.map((e) =>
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
                                                children: M.intl.string(f.default.BNS3zG),
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: M.intl.string(f.default.Z4xzQt),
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
                                                children: M.intl.string(f.default["UjuY5+"]),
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
                                                children: M.intl.string(f.default.jCh3RN),
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-xs/semibold",
                                                color: "text-strong",
                                                lineClamp: 1,
                                                children: M.intl.string(f.default.Huh5NL),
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
                                                children: M.intl.string(f.default["1vMGCb"]),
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
function X() {
    let e = t.useMemo(
        () => [
            { kind: "command", user: M.intl.string(f.default.OLzv4R), bot: M.intl.string(f.default.W7Fy0K) },
            { kind: "event", user: "", bot: M.intl.string(f.default["4tifyk"]) },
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
function q() {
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
                            children: M.intl.string(f.default.rwJmw7),
                        }),
                    ],
                }),
            }),
            K.map((e) =>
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
            (0, s.jsx)("img", { className: G.overlayBg, src: J, alt: "" }),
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
                                        children: M.intl.string(f.default["5W4UKF"]),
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
                                        children: M.intl.string(f.default.i4Rwkj),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, s.jsx)(x.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: M.intl.string(f.default.gMSF00),
                    }),
                    (0, s.jsx)(x.E, {
                        variant: "body-xs/normal",
                        color: "text-subtle",
                        lineClamp: 2,
                        children: M.intl.string(f.default.SLmIP0),
                    }),
                ],
            }),
        ],
    });
}
function U() {
    let e = t.useMemo(
        () => ({
            rule_name: M.intl.string(f.default.xFLhLc),
            examples: [
                { outcome: "block", content: M.intl.string(f.default.rs67Cj), reason: M.intl.string(f.default.A6lnlJ) },
                {
                    outcome: "allow",
                    content: M.intl.string(f.default["9qbVLT"]),
                    reason: M.intl.string(f.default.ljS39A),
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
function Y() {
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
                            (0, s.jsx)(W.LockIcon, { size: "xs", color: "currentColor", className: G.subtleIcon }),
                            (0, s.jsx)(x.E, {
                                tag: "span",
                                variant: "body-xs/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: M.intl.string(f.default.OS896p),
                            }),
                        ],
                    }),
                    (0, s.jsx)("span", {
                        className: G.pill,
                        children: (0, s.jsx)(x.E, {
                            tag: "span",
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: M.intl.string(f.default.lHV4at),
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
                            children: M.intl.string(f.default.IHxow9),
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: G.streakDots,
                        children: Z.map((e, l) =>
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
                                        children: (0, s.jsx)(D.CheckmarkSmallIcon, {
                                            size: "xxs",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 1,
                                        children: M.intl.string(f.default.xvnead),
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: G.checkRow,
                                children: [
                                    (0, s.jsx)("span", {
                                        className: G.checkboxChecked,
                                        children: (0, s.jsx)(D.CheckmarkSmallIcon, {
                                            size: "xxs",
                                            color: "currentColor",
                                        }),
                                    }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 1,
                                        children: M.intl.string(f.default.mZpHXp),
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
                                        children: M.intl.string(f.default.OLwGws),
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
function $(e) {
    let { surface: l } = e;
    switch (l) {
        case "profile_widget":
            return (0, s.jsx)(B, {});
        case "app":
        case "server":
            return (0, s.jsx)(O, {});
        case "bot":
            return (0, s.jsx)(X, {});
        case "voice_channel":
            return (0, s.jsx)(q, {});
        case "overlay":
            return (0, s.jsx)(Q, {});
        case "automod":
            return (0, s.jsx)(U, {});
        case "personal":
            return (0, s.jsx)(Y, {});
    }
}
function ee(e) {
    let { surface: l } = e,
        a = b[l];
    return (0, s.jsxs)("div", {
        className: G.card,
        children: [
            (0, s.jsx)($, { surface: l }),
            (0, s.jsxs)("div", {
                className: G.details,
                children: [
                    (0, s.jsx)(x.E, {
                        variant: "body-xs/semibold",
                        color: "text-subtle",
                        children: M.intl.string(f.default.pZc225),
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
                                            children: (0, s.jsx)(D.CheckmarkSmallIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                            }),
                                        }),
                                        (0, s.jsx)(x.E, {
                                            variant: "body-sm/normal",
                                            color: "text-default",
                                            children: M.intl.string(e),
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
var el = a(430775);
function ea(e) {
    let { transitionState: l, onClose: a, target: j } = e,
        N = b[j.surface],
        y = M.intl.formatToPlainString(N.title, { surfaceHook: (e) => e }).replace(/\n/g, " "),
        {
            target: k,
            guilds: I,
            canChangeTarget: S,
            effectiveGuildId: E,
            setTarget: w,
        } = (function (e, l) {
            let a = "profile_widget" === e.surface || "personal" === e.surface,
                s = (0, C.z9)(l),
                n = `${e.surface}:${e.guildId ?? ""}`,
                [i, r] = t.useState(null),
                d = i?.key === n ? i.target : null,
                o = t.useCallback(
                    (e) => {
                        r({ key: n, target: e });
                    },
                    [n],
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
        })(j, "ConjureContextualComposerModal"),
        [A, H] = t.useState(null),
        { promptBoxProps: R, importInput: z } = (0, p.A)(E, n.s7, N.composePrompt),
        P = t.useCallback(
            (e) => {
                (w(e), H(null));
            },
            [w],
        ),
        F = t.useCallback(() => {
            null == k ? H(M.intl.string(f.default["5WxaFS"])) : (H(null), R.onSubmit());
        }, [R, k]),
        W = t.useCallback(() => {
            null == k ? H(M.intl.string(f.default["5WxaFS"])) : (H(null), R.onImport());
        }, [R, k]),
        D = t.useCallback(
            (e, l) => {
                null == k ? H(M.intl.string(f.default["5WxaFS"])) : (H(null), R.onImportFile?.(e, l));
            },
            [R, k],
        ),
        T = (0, s.jsx)(v.A, {
            target: k,
            guilds: I,
            onChange: S ? P : void 0,
            placeholder: M.intl.string(f.default.BRveuj),
        });
    return (0, s.jsx)(i.d, {
        transitionState: l,
        onClose: a,
        "aria-label": y,
        size: "xl",
        children: (0, s.jsxs)("div", {
            className: el.DA,
            children: [
                (0, s.jsx)(r.h, { color: "blue", className: el.D7, "aria-hidden": !0 }),
                (0, s.jsx)("div", { className: el.XV, children: (0, s.jsx)(d.s_, { shouldColorMix: !0 }) }),
                (0, s.jsx)(o.Ip, {
                    className: el.XG,
                    children: (0, s.jsx)("div", {
                        className: el.Qs,
                        children: (0, s.jsxs)(c.F, {
                            component: (0, s.jsxs)("div", {
                                className: el.wx,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: el.wk,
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
                                                children: M.intl.string(f.default.uk6jhJ),
                                            }),
                                        ],
                                    }),
                                    (0, s.jsx)(m.D, {
                                        variant: "nitro-md",
                                        color: "text-subtle",
                                        className: el.DD,
                                        children: M.intl.format(N.title, {
                                            surfaceHook: (e, l) =>
                                                (0, s.jsx)("span", { className: el.Fp, children: e }, l),
                                        }),
                                    }),
                                    (0, s.jsx)(x.E, {
                                        variant: "body-md/normal",
                                        color: "text-default",
                                        className: el.h_,
                                        children: M.intl.string(N.body),
                                    }),
                                ],
                            }),
                            children: [
                                (0, s.jsxs)("div", {
                                    children: [
                                        (0, s.jsx)(h.A, {
                                            ...R,
                                            onSubmit: F,
                                            onImport: W,
                                            onImportFile: D,
                                            error: A ?? R.error,
                                            variant: "serverHome",
                                            placeholder: M.intl.string(N.placeholder),
                                            targetPicker: T,
                                            autoFocus: !0,
                                        }),
                                        z,
                                    ],
                                }),
                                (0, s.jsx)(ee, { surface: j.surface }),
                            ],
                        }),
                    }),
                }),
            ],
        }),
    });
}
