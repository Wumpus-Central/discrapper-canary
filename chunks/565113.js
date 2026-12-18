(n.r(t), n.d(t, { default: () => t7 }));
var a = n(477900),
    r = n(582128),
    s = n(855986),
    l = n(231723),
    i = n(861092),
    o = n(385703),
    c = n(485389),
    d = n(331322),
    u = n(404778),
    h = n(314116),
    m = n(143129),
    p = n(834730),
    x = n(43990),
    g = n(534514),
    v = n(150934),
    y = n(683071),
    f = n(691885),
    j = n(390239),
    b = n(562637),
    C = n(48396);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var w = n(522579),
    A = n(334545),
    S = n(389986),
    N = n(435558),
    k = n(235412),
    E = n(58829);
async function T() {
    let { payload: e, stats: t } = await (0, E.$)((0, b.C6)());
    return { ...t, rawBytes: e.rawBytes, compressedBytes: e.compressedBytes, hash: await (0, S.x7)(e.bytes) };
}
async function I() {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        t = (0, b.C6)(),
        { payload: n } = await (0, E.$)(t, !e),
        a = n.bytes;
    (0, w.saveAs)(
        new Blob([new Uint8Array(a)], { type: e ? "application/json" : "application/gzip" }),
        `cap-sync-${new Date().toISOString().slice(0, 10)}.json${e ? "" : ".gz"}`,
    );
}
var D = n(866665),
    _ = n(290136),
    $ = n(738188),
    B = n(663417),
    L = n(628284),
    M = n(5377),
    P = n(611496),
    R = n(240802);
let O = [
        ["projects", "Project", "Projects"],
        ["threads", "Thread", "Threads"],
        ["statuses", "Status", "Statuses"],
        ["settings", "Setting", "Settings"],
    ],
    z = [
        ["pull request", "Pull request", "Pull requests"],
        ["task", "Task", "Tasks"],
        ["page", "Page", "Pages"],
        ["artifacts", "Artifact", "Artifacts"],
        ["links", "Link", "Links"],
        ["preview", "Preview", "Previews"],
        ["branch", "Branch", "Branches"],
        ["build override", "Build override", "Build overrides"],
        ["experiment", "Experiment", "Experiments"],
        ["scheduled run", "Scheduled run", "Scheduled runs"],
        ["other", "Other", "Other"],
    ];
function U(e) {
    if (null == e || ("number" == typeof e && e <= 0)) return;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? void 0 : (0, M.i$)(t, "lll");
}
function G(e) {
    let { label: t, children: n } = e;
    return (0, a.jsxs)("div", {
        className: R.nM,
        children: [
            (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
            (0, a.jsx)(p.E, { variant: "body-sm/normal", tabularNumbers: !0, className: R.Uq, children: n }),
        ],
    });
}
function V(e) {
    let { title: t, children: n } = e,
        [s, l] = r.useState(!1);
    return (0, a.jsxs)("details", {
        className: R.AD,
        onToggle: (e) => l(e.currentTarget.open),
        children: [
            (0, a.jsxs)("summary", {
                children: [
                    (0, a.jsx)(p.E, { tag: "span", variant: "body-sm/medium", children: t }),
                    (0, a.jsx)(P.A, { expanded: s, placement: "trailing" }),
                ],
            }),
            n,
        ],
    });
}
function W(e) {
    let { counts: t } = e,
        n = r.useMemo(
            () =>
                (function (e) {
                    function t(t) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                        return t
                            .map((t) => {
                                let [a, r, s] = t,
                                    l = e[`${n}${a}`] ?? 0;
                                return { label: 1 === l ? r : s, count: l };
                            })
                            .filter((e) => {
                                let { count: t } = e;
                                return t > 0;
                            });
                    }
                    return [
                        { label: "Sidebar", rows: t(O) },
                        { label: "Details", rows: t(z, "Details: ").sort((e, t) => t.count - e.count) },
                        { label: "Housekeeping", rows: t([["tombstones", "Tombstone", "Tombstones"]]) },
                    ].filter((e) => {
                        let { rows: t } = e;
                        return t.length > 0;
                    });
                })(t),
            [t],
        );
    return 0 === n.length
        ? null
        : (0, a.jsx)(V, {
              title: "Breakdown",
              children: (0, a.jsx)(d.B, {
                  gap: 16,
                  children: n.map((e) =>
                      (0, a.jsx)(
                          "section",
                          {
                              "aria-label": e.label,
                              children: (0, a.jsxs)(d.B, {
                                  gap: 8,
                                  children: [
                                      (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: e.label }),
                                      e.rows.map((t) => {
                                          let { label: n, count: r } = t;
                                          return (0, a.jsx)(
                                              G,
                                              {
                                                  label:
                                                      "Housekeeping" === e.label
                                                          ? (0, a.jsx)(D.m, {
                                                                text: "Deletions kept so other devices remove them too",
                                                                children: (0, a.jsx)("span", {
                                                                    tabIndex: 0,
                                                                    className: R.cu,
                                                                    children: n,
                                                                }),
                                                            })
                                                          : n,
                                                  children: r.toLocaleString(),
                                              },
                                              n,
                                          );
                                      }),
                                  ],
                              }),
                          },
                          e.label,
                      ),
                  ),
              }),
          });
}
function H(e) {
    let { enabled: t, status: n, metrics: r } = e,
        s = "Syncing\u2026" === n || n.includes("queued"),
        l = null != r.legacyRecovery,
        i = U(r.lastSyncedAt),
        o = null != r.remoteError || null != r.error || !0 === r.readOnly,
        c = t ? (l || o ? $.WarningIcon : s ? B.RefreshIcon : L.CircleCheckIcon) : _.CircleQuestionIcon,
        u = t
            ? l
                ? "Needs your choice"
                : !0 === r.readOnly
                  ? "Update needed to sync"
                  : s
                    ? "Syncing\u2026"
                    : o
                      ? "Couldn't reach the sync message"
                      : !0 === r.pending
                        ? "Changes ready to sync"
                        : !0 === r.remoteChecked && null == r.remote
                          ? "Ready for your first sync"
                          : null != r.remote && r.remote.rev > r.revision
                            ? "Updates ready to sync"
                            : null != i
                              ? `Synced ${i}`
                              : "Ready to sync"
            : "Off",
        h = t
            ? l || o
                ? "var(--icon-feedback-warning)"
                : s || !0 === r.pending
                  ? "var(--icon-default)"
                  : "var(--icon-feedback-positive)"
            : "var(--icon-muted)";
    return (0, a.jsx)("div", {
        role: "status",
        "aria-live": "polite",
        children: (0, a.jsxs)(d.B, {
            direction: "horizontal",
            gap: 8,
            align: "center",
            children: [
                (0, a.jsx)(c, { size: "sm", color: h, "aria-hidden": !0 }),
                (0, a.jsx)(p.E, { variant: "body-sm/normal", children: u }),
            ],
        }),
    });
}
let Y = r.createContext(null);
function q(e) {
    return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1024 / 1024).toFixed(2)} MB`;
}
function F() {
    let e = r.useContext(Y);
    if (null == e) return null;
    let { enabled: t, metrics: n, status: s } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(m.d, {
                label: "Sync Cap across clients",
                description:
                    "Keep Cap data up to date using a pinned message in your DM with Cap. Your data stays saved on this device when sync is off.",
                checked: t,
                onChange: j.Jj,
            }),
            (0, a.jsx)(H, { enabled: t, status: s, metrics: n }),
            t &&
                null != n.error &&
                null == n.legacyRecovery &&
                (0, a.jsx)(p.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children:
                        !0 === n.readOnly
                            ? "Update Discord before syncing again."
                            : "Your local data is safe. Try Sync now again.",
                }),
            (0, a.jsx)(x.$, {
                text: "Sync now",
                size: "sm",
                variant: t && null == n.legacyRecovery ? "primary" : "secondary",
                disabled: !t || !0 === n.readOnly || null != n.legacyRecovery || "Syncing\u2026" === s,
                onClick: b.Or,
            }),
        ],
    });
}
function K() {
    let e = r.useContext(Y);
    if (null == e) return null;
    let { local: t, busy: n, run: s, setLocal: l } = e;
    return (0, a.jsx)("section", {
        "aria-label": "This device (local)",
        children: (0, a.jsxs)(d.B, {
            gap: 8,
            children: [
                (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "This device (local)" }),
                null == t
                    ? (0, a.jsx)(p.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: "Measuring local data\u2026",
                      })
                    : (0, a.jsxs)(a.Fragment, {
                          children: [
                              (0, a.jsx)(p.E, {
                                  variant: "body-md/medium",
                                  tabularNumbers: !0,
                                  children: `${q(t.rawBytes)} \xb7 ${t.recordCount.toLocaleString()} ${1 === t.recordCount ? "record" : "records"}`,
                              }),
                              (0, a.jsx)(W, { counts: t.counts }),
                              null != U(t.lastChangedAt) &&
                                  (0, a.jsx)(G, { label: "Last changed", children: U(t.lastChangedAt) }),
                          ],
                      }),
                (0, a.jsx)(p.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children: "Updated when you open this pane. Refresh to include recent changes.",
                }),
                (0, a.jsx)(x.$, {
                    text: "Refresh",
                    variant: "secondary",
                    size: "sm",
                    disabled: n,
                    onClick: () => s(async () => l(await T())),
                }),
            ],
        }),
    });
}
function X() {
    let e = r.useContext(Y);
    if (null == e) return null;
    let { enabled: t, metrics: n } = e,
        s = t
            ? null != n.remote && n.remote.rev > n.revision
                ? "Another device has changes. Sync now to combine them with yours."
                : null
            : "Turn on sync to check for updates.";
    return (0, a.jsxs)(d.B, {
        gap: 20,
        children: [
            (0, a.jsx)("section", {
                "aria-label": "Sync message (remote)",
                children: (0, a.jsxs)(d.B, {
                    gap: 8,
                    children: [
                        (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "Sync message (remote)" }),
                        null != n.remote
                            ? (0, a.jsxs)(a.Fragment, {
                                  children: [
                                      n.remote.size > 0 &&
                                          (0, a.jsx)(G, { label: "Attachment", children: q(n.remote.size) }),
                                      "" !== n.remote.by &&
                                          (0, a.jsx)(G, {
                                              label: "Last writer",
                                              children:
                                                  n.remote.by === C.A.getClientId() ? "This device" : "Another device",
                                          }),
                                      null != U(n.remote.updatedAt) &&
                                          (0, a.jsx)(G, { label: "Updated", children: U(n.remote.updatedAt) }),
                                      null != s &&
                                          (0, a.jsx)(p.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: s,
                                          }),
                                  ],
                              })
                            : (0, a.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: t
                                      ? null != n.remoteError
                                          ? "Try Sync now to check again."
                                          : n.remoteChecked
                                            ? "Your first sync will create a pinned message in your DM with Cap."
                                            : "Sync now to check for a saved copy."
                                      : "Turn on sync to check for a saved copy.",
                              }),
                    ],
                }),
            }),
            (0, a.jsx)(Q, { ...e }),
        ],
    });
}
function Z() {
    let e = r.useContext(Y);
    if (null == e) return null;
    let { busy: t, run: n, inputRef: s, backup: l, setBackup: i, error: o } = e;
    return (0, a.jsxs)(d.B, {
        gap: 12,
        children: [
            (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "Backup" }),
            (0, a.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: "Save a backup or combine a saved copy with your data. Backups work with sync off.",
            }),
            (0, a.jsxs)("div", {
                className: R.o1,
                children: [
                    (0, a.jsx)(x.$, {
                        text: "Export backup",
                        variant: "secondary",
                        size: "sm",
                        disabled: t,
                        onClick: () => n(() => I()),
                    }),
                    (0, a.jsx)(x.$, {
                        text: "Import file\u2026",
                        variant: "secondary",
                        size: "sm",
                        disabled: t,
                        onClick: () => s.current?.activateUploadDialogue(),
                    }),
                ],
            }),
            (0, a.jsx)(v.S, { label: "Export a backup before importing", checked: l, onChange: i }),
            null != o && (0, a.jsx)(y.w, { type: "warning", role: "alert", message: o }),
        ],
    });
}
function J() {
    let e = r.useContext(Y);
    if (null == e) return null;
    let { preferences: t, enabled: n, metrics: s, busy: l, run: i } = e;
    return (0, a.jsx)(V, {
        title: "Advanced",
        children: (0, a.jsxs)(d.B, {
            gap: 20,
            children: [
                (0, a.jsx)(f.l, {
                    label: "Sync interval",
                    description: "Changes are combined before uploading. Uploads are always at least 30 seconds apart.",
                    selectionMode: "single",
                    clearable: !1,
                    value: t.intervalMinutes ?? "blur",
                    disabled: !n,
                    options: [
                        ...[1, 5, 15, 30].map((e) => ({
                            id: String(e),
                            value: e,
                            label: `${e} ${1 === e ? "minute" : "minutes"}`,
                        })),
                        { id: "blur", value: "blur", label: "Only when I leave the window" },
                    ],
                    onSelectionChange: (e) => (0, j.me)({ intervalMinutes: "blur" === e ? null : e }),
                }),
                (0, a.jsx)(m.d, {
                    label: "Sync when the window loses focus",
                    checked: t.syncOnBlur || null === t.intervalMinutes,
                    disabled: !n || null === t.intervalMinutes,
                    onChange: (e) => (0, j.me)({ syncOnBlur: e }),
                }),
                (0, a.jsxs)(d.B, {
                    gap: 8,
                    children: [
                        (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "Diagnostics" }),
                        null != s.remote &&
                            (0, a.jsx)(G, { label: "Remote revision", children: s.remote.rev.toLocaleString() }),
                        (0, a.jsx)(G, { label: "Last synced revision", children: s.revision.toLocaleString() }),
                        s.remote?.hash != null &&
                            "" !== s.remote.hash &&
                            (0, a.jsx)(G, { label: "Remote hash", children: s.remote.hash }),
                        n &&
                            (s.error ?? s.remoteError) != null &&
                            (0, a.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: s.error ?? s.remoteError,
                            }),
                    ],
                }),
                (0, a.jsx)(x.$, {
                    text: "Export plain JSON",
                    variant: "secondary",
                    size: "sm",
                    disabled: l,
                    onClick: () => i(() => I(!0)),
                }),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(ee, { ...e }),
            ],
        }),
    });
}
function Q(e) {
    let { enabled: t, metrics: n, busy: r, inputRef: s } = e;
    return null == n.legacyRecovery
        ? null
        : (0, a.jsxs)(d.B, {
              gap: 8,
              children: [
                  (0, a.jsx)(p.E, {
                      variant: "body-sm/normal",
                      children:
                          "Another device wrote this old sync copy. Download its attachment from your DM with Cap to import it first, or replace it with this device\u2019s data.",
                  }),
                  (0, a.jsx)(x.$, {
                      text: "Replace the old sync copy with this device's data",
                      fullWidth: !0,
                      variant: "critical-secondary",
                      size: "sm",
                      disabled: !t || r,
                      onClick: () => {
                          let e = n.legacyRecovery;
                          (0, h.A)({
                              title: "Replace the old sync copy?",
                              subtitle:
                                  "Cap data saved only in the old attachment will be lost from the shared sync copy. This device\u2019s data stays saved. Download the old attachment from your DM with Cap first if you want to keep it.",
                              confirmText: "Replace sync copy",
                              cancelText: "Cancel",
                              variant: "critical",
                              onConfirm: () => (0, b.qQ)(e),
                          });
                      },
                  }),
                  (0, a.jsx)(x.$, {
                      text: "Import the old copy first",
                      variant: "primary",
                      size: "sm",
                      disabled: r,
                      onClick: () => s.current?.activateUploadDialogue(),
                  }),
              ],
          });
}
function ee(e) {
    let { enabled: t, metrics: n } = e;
    return (0, a.jsxs)(d.B, {
        gap: 8,
        children: [
            (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "Reset shared copy" }),
            (0, a.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: "Replace the shared copy with your combined data. Your local data stays saved.",
            }),
            (0, a.jsx)(x.$, {
                text: "Reset sync data",
                disabled: !t || !0 === n.readOnly,
                size: "sm",
                variant: "critical-secondary",
                onClick: () =>
                    (0, h.A)({
                        title: "Reset sync data?",
                        subtitle:
                            "This replaces the shared copy with your combined Cap data. Your local data stays saved. Sync stays on.",
                        confirmText: "Reset sync data",
                        cancelText: "Cancel",
                        variant: "critical",
                        onConfirm: b.no,
                    }),
            }),
        ],
    });
}
var et = n(307955);
function en() {
    let e = r.useContext(Y);
    if (null == e) return null;
    let { inputRef: t, chooseImport: n, busy: s } = e;
    return (0, a.jsx)("div", {
        className: R.Fg,
        children: (0, a.jsx)(et.A, {
            ref: t,
            onChange: n,
            multiple: !1,
            filters: [{ name: "Cap data files", extensions: ["json", "gz"] }],
            tabIndex: -1,
            "aria-hidden": !0,
            disabled: s,
        }),
    });
}
function ea(e) {
    let { children: t, visible: n = !0 } = e,
        l = (function (e) {
            let t = (0, s.bG)([C.A], () => C.A.isEnabled()),
                n = (0, s.bG)([C.A], () => C.A.getPreferences()),
                a = (0, s.bG)([C.A], () => C.A.getMetrics()),
                l = (0, s.bG)([C.A], () => C.A.getStatus()),
                [i, o] = r.useState(),
                [c, d] = r.useState(),
                [u, m] = r.useState(!0),
                p = r.useRef(null);
            r.useEffect(() => {
                if (!e) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            let e = await T();
                            t && o(e);
                        } catch (e) {
                            t && d(e instanceof Error ? e.message : "Could not measure local Cap data.");
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e]);
            let { busy: x, run: g } = (function (e) {
                    let [t, n] = r.useState(!1);
                    return {
                        busy: t,
                        run: r.useCallback(
                            async (t) => {
                                (n(!0), e(void 0));
                                try {
                                    await t();
                                } catch (t) {
                                    e(t instanceof Error ? t.message : "Could not complete the Cap file operation.");
                                } finally {
                                    n(!1);
                                }
                            },
                            [e],
                        ),
                    };
                })(d),
                v = r.useCallback(
                    async (e) => {
                        let t = e.currentTarget,
                            n = t.files?.[0];
                        ((t.value = ""),
                            null != n &&
                                (await g(async () => {
                                    let e = await (async function (e) {
                                        let t;
                                        if (e.size > k.Cu)
                                            throw Error("Cap sync file is too large. Nothing was imported.");
                                        let n = (0, b.C6)(),
                                            a = new Uint8Array(await e.arrayBuffer());
                                        t =
                                            31 === a[0] ||
                                            (123 === a[0] &&
                                                new TextDecoder().decode(a.subarray(0, 100)).includes('"encoding"'))
                                                ? await (0, A.X)(a)
                                                : new TextDecoder().decode(a);
                                        let r = (0, k.kE)(t, n.accountId);
                                        return {
                                            ...(function (e, t) {
                                                let n = (0, k.EP)(e, t),
                                                    a = 0,
                                                    r = 0,
                                                    s = 0;
                                                for (let [t, l] of Object.entries(n.records)) {
                                                    let n = e.records[t];
                                                    !(0, N.isEqual)(n, l) &&
                                                        (l.deleted
                                                            ? null != n && !n.deleted && s++
                                                            : null == n || n.deleted
                                                              ? a++
                                                              : r++);
                                                }
                                                return { added: a, updated: r, removed: s, document: t };
                                            })(n, r),
                                            sourceHash: await (0, S.x7)(a),
                                        };
                                    })(n);
                                    (0, h.A)({
                                        title: "Merge Cap data from file?",
                                        subtitle: `${e.added} added \xb7 ${e.updated} updated \xb7 ${e.removed} deleted. Other local data stays saved.${u ? " A local backup will download first." : ""}`,
                                        confirmText: "Merge data",
                                        cancelText: "Cancel",
                                        variant: "primary",
                                        onConfirm: () =>
                                            g(async () => {
                                                (await (async function (e, t, n) {
                                                    (t && (await I()), await (0, b.My)(e, n));
                                                })(e.document, u, e.sourceHash),
                                                    o(await T()));
                                            }),
                                    });
                                })));
                    },
                    [u, g, o],
                );
            return r.useMemo(
                () => ({
                    enabled: t,
                    preferences: n,
                    metrics: a,
                    status: l,
                    local: i,
                    setLocal: o,
                    error: c,
                    busy: x,
                    backup: u,
                    setBackup: m,
                    inputRef: p,
                    run: g,
                    chooseImport: v,
                }),
                [t, n, a, l, i, c, x, u, g, v],
            );
        })(n);
    return (0, a.jsxs)(Y.Provider, { value: l, children: [t, (0, a.jsx)(en, {})] });
}
function er() {
    return (0, a.jsx)(ea, {
        children: (0, a.jsxs)(d.B, {
            gap: 20,
            children: [
                (0, a.jsx)(F, {}),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(K, {}),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(X, {}),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(Z, {}),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(J, {}),
            ],
        }),
    });
}
var es = n(301079),
    el = n(460221),
    ei = n(625903),
    eo = n(650809),
    ec = n(152367),
    ed = n(955475),
    eu = n(435271),
    eh = n(387758),
    em = n(419954),
    ep = n(274065),
    ex = n(107687),
    eg = n(973297),
    ev = n(611677),
    ey = n(270003),
    ef = n(771871),
    ej = n(396055),
    eb = n(316952);
function eC() {
    let e = (0, s.bG)([o.A], () => o.A.getListDensity()),
        t = r.useId();
    return (0, a.jsxs)(ey.n, {
        "aria-labelledby": t,
        children: [
            (0, a.jsx)(g.D, { variant: "heading-sm/semibold", id: t, children: "List density" }),
            (0, a.jsx)(ef.z, {
                "aria-labelledby": t,
                value: e,
                options: [
                    { name: "Compact", value: "compact", desc: "One line" },
                    { name: "Comfortable", value: "default", desc: "Two lines" },
                ],
                onChange: (e) => (0, ej.$A)(e),
            }),
        ],
    });
}
var ew = n(821609),
    eA = n(97469),
    eS = n(503698),
    eN = n.n(eS),
    ek = n(38021),
    eE = n(678708),
    eT = n(775946),
    eI = n(640302),
    eD = n(3026),
    e_ = n(964306),
    e$ = n(672812),
    eB = n(736541);
function eL(e) {
    (e.preventDefault(), e.stopPropagation());
}
function eM(e) {
    let {
        icon: t,
        name: n,
        children: s,
        subtitle: l,
        subtitleColor: i,
        hasActiveEvent: o = !1,
        disableOverflowTooltip: c = !1,
    } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsxs)("div", {
                className: e$.Y5,
                children: [
                    t,
                    (0, a.jsx)(eD.A, {
                        className: eN()(e$.UU, eB["body-md/medium"], { [e$.NW]: o }),
                        shouldShow: !c,
                        "aria-hidden": !0,
                        children: n,
                    }),
                    r.Children.count(s) > 0
                        ? (0, a.jsx)("div", { onClick: eL, onKeyPress: eL, className: e$.Y_, children: s })
                        : null,
                ],
            }),
            null != l
                ? (0, a.jsx)("div", {
                      className: e$.MA,
                      children: (0, a.jsx)(p.E, {
                          color: i ?? "text-muted",
                          variant: "body-xs/medium",
                          className: e$.VA,
                          children: l,
                      }),
                  })
                : null,
        ],
    });
}
let eP = {
    SELECTED: e$.J1,
    CONNECTED: e$.d4,
    UNREAD_IMPORTANT: e$.V2,
    UNREAD_LESS_IMPORTANT: e$.modeUnreadLessImportant,
    MUTED: e$.F4,
    LOCKED: e$.yg,
};
function eR(e) {
    let { unread: t, isImportant: n, unreadClassName: r, children: s, ...l } = e;
    return (0, a.jsxs)("div", {
        ...l,
        children: [t ? (0, a.jsx)("div", { className: eN()(e$.gy, n ? e$.WS : void 0, r) }) : null, s],
    });
}
function eO(e) {
    let {
        name: t,
        icon: n,
        subtitle: r,
        unread: s = !1,
        thread: l = !1,
        className: i,
        unreadClassName: o,
        children: c,
    } = e;
    return (0, a.jsx)(eR, {
        className: eN()(
            e$.iE,
            l ? e$.ZS : e$.typeDefault,
            (function (e) {
                let { selected: t, connected: n, locked: a, muted: r, unread: s, isImportant: l } = e;
                if (t) return eN()(e_.rM, eP.SELECTED);
                if (n) return eN()(e_.rM, eP.CONNECTED);
                if (a) return eP.LOCKED;
                if (r) return eP.MUTED;
                if (s)
                    if (l) return eP.UNREAD_IMPORTANT;
                    else return eP.UNREAD_LESS_IMPORTANT;
                return null;
            })({ unread: s, isImportant: !0 }),
            i,
        ),
        unread: s,
        isImportant: !0,
        unreadClassName: o,
        children: (0, a.jsx)("div", {
            children: (0, a.jsx)("div", {
                className: e$.nf,
                children: (0, a.jsx)(eM, {
                    icon: n,
                    name: (0, a.jsx)(p.E, { tag: "span", variant: "body-md/medium", color: "none", children: t }),
                    subtitle: r,
                    disableOverflowTooltip: !0,
                    children: c,
                }),
            }),
        }),
    });
}
var ez = n(183365),
    eU = n(122636),
    eG = n(595721),
    eV = n(221081),
    eW = n(609451),
    eH = n(916630),
    eY = n(474613),
    eq = n(703403),
    eF = n(237688),
    eK = n(797139),
    eX = n(334567),
    eZ = n(928578);
let eJ = [
    {
        id: "cap-preview-welcome",
        titleMessage: "Welcome flow",
        rows: [
            {
                name: "Review the welcome flow",
                titleMessage: "Review the welcome flow",
                status: eH.x.NEEDS_REVIEW,
                unread: !0,
                mentions: 1,
                followup: !0,
            },
            { name: "Investigate a flaky test", titleMessage: "Investigate a flaky test", status: eH.x.WORKING },
        ],
    },
];
function eQ(e) {
    let { status: t } = e;
    return (0, a.jsx)(eV.z, {
        status: t,
        time: "5m",
        accessory: (0, a.jsx)(p.E, { tag: "span", variant: "body-xs/normal", color: "text-muted", children: "#4821" }),
    });
}
function e0(e) {
    let { child: t, project: n, last: r } = e;
    return t
        ? (0, a.jsx)("span", { className: eq.H8, "aria-hidden": !0, children: (0, a.jsx)(eI.bl, { isLast: !0 }) })
        : n
          ? (0, a.jsx)(eG.v0, { last: r })
          : null;
}
function e1(e) {
    let {
            name: t,
            status: n,
            compact: s,
            treatment: l,
            unread: i,
            mentions: o,
            last: c = !1,
            child: d = !1,
            project: u = !0,
            followup: h = !1,
        } = e,
        m = r.useRef(null),
        { density: p } = (0, ek.wR)(),
        x = (0, eU.d)(m, { signature: t, compact: s, collapsed: !1, treatment: l, density: p });
    return (0, a.jsxs)("li", {
        className: eN()(eZ.nM, eF.RK, { [eF.g0]: u && !d, [eK.ah]: u && 1 === l && !d, [eq.jf]: d }),
        children: [
            (0, a.jsx)(e0, { child: d, project: u, last: c }),
            (0, a.jsx)(eO, {
                name: t,
                thread: d || (u && 2 === l),
                unread: i,
                unreadClassName: u && 1 === l ? eK.XR : void 0,
                icon: (0, a.jsx)("span", {
                    ref: m,
                    className: eX.q,
                    children: (0, a.jsx)(eY.A, { status: n, compact: !0 }),
                }),
                subtitle: s ? null : (0, a.jsx)(eQ, { status: n }),
                children: null == o ? null : (0, a.jsx)(eT.A, { mentionsCount: o, isMentionLowImportance: !1 }),
            }),
            h
                ? (0, a.jsx)(ez.A, {
                      ref: x,
                      threadId: "cap-preview-followup",
                      count: 1,
                      compact: s,
                      children: (0, a.jsx)(e1, {
                          name: "Check keyboard navigation",
                          status: eH.x.RESOLVED,
                          compact: s,
                          treatment: l,
                          child: !0,
                      }),
                  })
                : null,
        ],
    });
}
function e2(e) {
    let { compact: t, treatment: n } = e,
        { density: r } = (0, ek.wR)();
    return (0, a.jsx)("div", {
        className: eZ.VH,
        inert: !0,
        "data-cap-appearance-preview": !0,
        "data-cap-list-density": t ? "compact" : "default",
        "data-cap-project-style": n,
        children: (0, a.jsxs)("ul", {
            className: eZ.p_,
            children: [
                (0, a.jsx)("li", {
                    className: eF.L1,
                    "data-cap-density": r,
                    children: (0, a.jsx)(eW.A, { name: "Chats", collapsed: !1 }),
                }),
                (0, a.jsx)(e1, {
                    name: "Plan the next iteration",
                    status: eH.x.UNKNOWN,
                    compact: t,
                    treatment: n,
                    project: !1,
                }),
                eJ.map((e) =>
                    (0, a.jsxs)(
                        eG.f6,
                        {
                            projectId: e.id,
                            name: e.titleMessage,
                            treatment: n,
                            compact: t,
                            header: (0, a.jsx)(
                                "li",
                                {
                                    className: eF.L1,
                                    "data-cap-project-id": e.id,
                                    "data-cap-density": r,
                                    children: (0, a.jsx)(eW.A, {
                                        name: e.titleMessage,
                                        collapsed: !1,
                                        icon: (0, a.jsx)(eE.FolderIcon, {
                                            size: "xs",
                                            color: "currentColor",
                                            "aria-hidden": !0,
                                        }),
                                    }),
                                },
                                `category-${e.id}`,
                            ),
                            hasArchived: !1,
                            children: [
                                e.rows.map((r, s) => {
                                    let { titleMessage: l, ...i } = r;
                                    return (0, a.jsx)(
                                        e1,
                                        { ...i, name: l, compact: t, treatment: n, last: s === e.rows.length - 1 },
                                        i.name,
                                    );
                                }),
                                1 === n ? (0, a.jsx)("li", { className: eK.vV, role: "presentation" }) : null,
                            ],
                        },
                        e.id,
                    ),
                ),
            ],
        }),
    });
}
var e3 = n(815333);
function e8() {
    let e = (0, s.bG)([o.A], () => "compact" === o.A.getListDensity()),
        t = (0, eb.S)(),
        n = (0, eA.NC)();
    return (0, a.jsx)("aside", {
        "aria-label": "Sidebar preview",
        "data-cap-settings-preview": !0,
        className: e3.VH,
        children: (0, a.jsx)(ew.N, {
            theme: n,
            children: (n) =>
                (0, a.jsx)("div", { className: n, children: (0, a.jsx)(e2, { compact: e, treatment: t }) }),
        }),
    });
}
function e4() {
    let e = (0, a.jsxs)(ev.l, {
        onSubmit: (e) => e.preventDefault(),
        children: [(0, a.jsx)(eC, {}), (0, a.jsx)(u.c, {}), (0, a.jsx)(e6, {})],
    });
    return (0, a.jsx)("div", {
        className: e3.$8,
        children: (0, a.jsxs)("div", {
            className: e3.Zp,
            children: [
                (0, a.jsx)("div", { children: e }),
                (0, a.jsx)("div", { className: e3.Bo, children: (0, a.jsx)(e8, {}) }),
            ],
        }),
    });
}
function e6() {
    let e = (0, eb.S)(),
        t = r.useId();
    return (0, a.jsxs)(ey.n, {
        "aria-labelledby": t,
        children: [
            (0, a.jsx)(g.D, { variant: "heading-sm/semibold", id: t, children: "Project style" }),
            (0, a.jsx)(ef.z, {
                "aria-labelledby": t,
                value: e,
                options: [
                    { name: "Default", value: 0 },
                    { name: "Grouped blocks", value: 1 },
                    { name: "Spines", value: 2 },
                ],
                onChange: (e) => (0, ej.Jd)(e),
            }),
        ],
    });
}
var e5 = n(333007),
    e7 = n(646514),
    e9 = n(240248),
    te = n(246681);
let tt = (0, e9.xI)(e7.A.space.PX_128) + (0, e9.xI)(e7.A.space.PX_64) + (0, e9.xI)(e7.A.space.PX_32),
    tn = 2 * (0, e9.xI)(e7.A.space.PX_128) + (0, e9.xI)(e7.A.space.PX_32),
    ta = (0, e9.xI)(e7.A.space.PX_128) + (0, e9.xI)(e7.A.space.PX_64),
    tr = (0, e9.xI)(e7.A.space.PX_24),
    ts = (0, e9.xI)(e7.A.space.PX_8),
    tl = "--custom-cap-appearance-controls-width";
function ti(e) {
    let { children: t } = e;
    return (0, a.jsx)("div", { className: te.ne, "data-cap-appearance-controls": !0, children: t });
}
function to() {
    let e = r.useRef(null),
        [t] = r.useState(() => {
            let e = document.createElement("div");
            return ((e.className = te.DU), (e.hidden = !0), (e.dataset.capAppearanceFloating = ""), e);
        });
    return (
        r.useLayoutEffect(() => {
            let n = e.current,
                a = n?.closest("[data-cap-settings-modal]"),
                r = n?.closest('[data-mana-component="layer-modal"]');
            if (null == n || null == a || null == r) return;
            r.append(t);
            let s = n.parentElement;
            for (; null != s && !["auto", "scroll"].includes(getComputedStyle(s).overflowY);) s = s.parentElement;
            let l = !1,
                i = a.style.getPropertyValue(tl);
            function o() {
                if (l || null == n || null == a || null == r) return;
                let e = r.getBoundingClientRect(),
                    i = n.getBoundingClientRect(),
                    o = e.width / r.offsetWidth;
                if (!Number.isFinite(o) || o <= 0 || 0 === n.offsetWidth) return;
                let c = (function (e) {
                    let { contentLeft: t, contentTop: n, contentWidth: a, modalWidth: r, modalHeight: s } = e,
                        l = r - ts - t;
                    if (l < tt + ta + tr) return null;
                    let i = Math.min(tn, Math.max(tt, Math.floor(0.4 * l))),
                        o = r - ts - i;
                    return {
                        left: o,
                        top: n,
                        width: i,
                        controlsWidth: Math.min(a, o - tr - t),
                        maxHeight: Math.max(0, s - ts - n),
                    };
                })({
                    contentLeft: (i.left - e.left) / o,
                    contentTop: (i.top - e.top) / o + (s?.scrollTop ?? 0),
                    contentWidth: n.offsetWidth,
                    modalWidth: r.clientWidth,
                    modalHeight: r.clientHeight,
                });
                (t.toggleAttribute("hidden", null == c),
                    a.style.setProperty(tl, null == c ? "100%" : `${c.controlsWidth}px`),
                    null != c &&
                        (t.style.setProperty("--custom-cap-preview-left", `${c.left}px`),
                        t.style.setProperty("--custom-cap-preview-top", `${c.top}px`),
                        t.style.setProperty("--custom-cap-preview-width", `${c.width}px`),
                        t.style.setProperty("--custom-cap-preview-max-height", `${c.maxHeight}px`)));
            }
            o();
            let c = new ResizeObserver(o);
            return (
                c.observe(n),
                c.observe(r),
                window.addEventListener("resize", o),
                () => {
                    ((l = !0),
                        c.disconnect(),
                        window.removeEventListener("resize", o),
                        t.remove(),
                        "" === i ? a.style.removeProperty(tl) : a.style.setProperty(tl, i));
                }
            );
        }, [t]),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)("div", { className: te.Y3, ref: e, "data-cap-appearance-preview-anchor": !0 }),
                (0, e5.createPortal)((0, a.jsx)(e8, {}), t),
            ],
        })
    );
}
function tc() {
    let e = (0, s.bG)([o.A], () => o.A.getAutomations());
    return (0, a.jsxs)(d.B, {
        gap: 20,
        children: [
            (0, a.jsx)(m.d, {
                label: "Let the client send requests to Cap",
                description:
                    "Small requests posted as you, in the conversation. Cap replies quietly; your client groups the pair.",
                checked: e.enabled,
                onChange: (t) => (0, ej.ll)(t, e.nameStacks),
            }),
            (0, a.jsx)(u.c, {}),
            (0, a.jsx)(m.d, {
                label: "Name stacks automatically",
                description: "Suggest a name after a stack settles for 3 minutes. Your own names are kept.",
                checked: e.nameStacks,
                disabled: !e.enabled,
                onChange: (t) => (0, ej.ll)(e.enabled, t),
            }),
        ],
    });
}
var td = n(151754),
    tu = n.n(td),
    th = n(993077),
    tm = n(47167),
    tp = n(734057),
    tx = n(71393),
    tg = n(994500),
    tv = n(287809),
    ty = n(586335);
n(321073);
var tf = n(237528),
    tj = n(939249),
    tb = n(682163),
    tC = n(863005),
    tw = n(725501);
function tA(e, t) {
    let n = tC.A.getActiveJoinedThreadsForParent(e, t),
        a = new Set(
            o.A.getRememberedThreads()
                .filter((n) => n.guildId === e && n.parentId === t)
                .map((e) => {
                    let { id: t } = e;
                    return t;
                }),
        );
    for (let n of o.A.getTrackedThreadIds()) {
        let r = tp.A.getChannel(n);
        r?.guild_id === e && r.parent_id === t && a.add(n);
    }
    for (let { channel: e } of Object.values(n)) a.add(e.id);
    let r = 0,
        s = 0;
    for (let e of a) {
        let t = tp.A.getChannel(e) ?? n[e]?.channel;
        (0, tw.Tu)(t, null != n[e]) ? s++ : r++;
    }
    return { active: r, archived: s };
}
var tS = n(945070),
    tN = n(539233),
    tk = n(123292),
    tE = n(255006);
function tT(e) {
    let { channelId: t, onGeneral: n } = e,
        r = (0, s.bG)([o.A], () => o.A.getSendMode()),
        l = (0, s.bG)([o.A], () => o.A.getSendModeOverride(t), [t]),
        i = (0, s.bG)([o.A], () => o.A.getConfig()?.commands?.privateThread);
    return (0, a.jsxs)(d.B, {
        gap: 8,
        children: [
            (0, a.jsx)(ef.z, {
                label: "Start new conversations",
                description: "Applies outside projects. A project's conversation setting takes precedence.",
                value: l ?? "inherit",
                options: [
                    {
                        value: "inherit",
                        name: "Use global default",
                        desc: `Follow your Cap setting (currently: ${tE.U8[r].toLowerCase()}).`,
                    },
                    ...(0, tE.s4)(i),
                ],
                onChange: (e) => {
                    "inherit" === e ? (0, ej.QL)(t) : (0, ej.aQ)(e, t);
                },
            }),
            (0, a.jsx)(tk.Q, {
                text: "General \u2192 Start new conversations",
                textVariant: "body-sm/normal",
                onClick: n,
            }),
        ],
    });
}
var tI = n(953880);
function tD(e) {
    let { guildId: t, channelId: n } = e,
        r = (0, s.bG)([o.A, tp.A, tC.A], () => tA(t, n), [t, n], tu());
    return (0, a.jsxs)(d.B, {
        direction: "horizontal",
        gap: 8,
        fullWidth: !1,
        children: [
            (0, a.jsx)(tf.v, { text: `Active (${r.active})`, variant: "grayLight" }),
            (0, a.jsx)(D.m, {
                text: "Only threads Cap has imported or seen",
                children: (0, a.jsx)("span", {
                    children: (0, a.jsx)(tf.v, { text: `Archived (${r.archived})`, variant: "grayLight" }),
                }),
            }),
        ],
    });
}
function t_(e) {
    let { guildId: t, channelId: n, name: r, isConfigured: s, lastChannel: l } = e;
    return (0, a.jsx)(x.$, {
        text: "Remove channel",
        variant: "critical-secondary",
        size: "sm",
        onClick: function () {
            let e,
                a = (function (e, t) {
                    let { active: n, archived: a } = tA(e, t);
                    return n + a;
                })(t, n);
            0 === a
                ? (0, ej.qD)(n)
                : (0, h.A)({
                      title: `Remove ${r}?`,
                      subtitle:
                          ((e = [
                              (function (e) {
                                  let { count: t } = e;
                                  return 1 === Math.abs(t)
                                      ? `You have ${t} conversation from this channel in Cap. Removing it will hide them from the Cap sidebar, History, and projects. Your threads in Discord aren't affected.`
                                      : `You have ${t} conversations from this channel in Cap. Removing it will hide them from the Cap sidebar, History, and projects. Your threads in Discord aren't affected.`;
                              })({ count: a }),
                          ]),
                          s &&
                              e.push(
                                  "This channel comes from your config and will return when you paste that config again.",
                              ),
                          l && e.push("You'll need to add a channel to start new conversations."),
                          e.join(" ")),
                      confirmText: "Remove channel",
                      cancelText: "Cancel",
                      onConfirm: () => (0, ej.qD)(n),
                  });
        },
    });
}
function t$(e) {
    let {
        guildId: t,
        channelId: n,
        name: r,
        isConfigured: s,
        lastChannel: l,
        channel: i,
        guild: o,
        isExpanded: c,
        bodyId: h,
        onToggle: m,
        onGeneral: g,
    } = e;
    return (0, a.jsxs)(th.Z, {
        className: tI.Nr,
        children: [
            (0, a.jsxs)(tj.D, {
                className: tI.ZO,
                "aria-expanded": c,
                "aria-controls": h,
                onClick: m,
                children: [
                    null != o && (0, a.jsx)(tb.Ay, { guild: o, size: tb.Ay.Sizes.MEDIUM }),
                    (0, a.jsxs)(d.B, {
                        gap: 4,
                        className: tI.E8,
                        children: [
                            (0, a.jsx)(p.E, {
                                variant: "body-md/semibold",
                                lineClamp: 1,
                                children: (0, a.jsx)(tN.Ay, { channel: i, children: r }),
                            }),
                            (0, a.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                lineClamp: 1,
                                children: o?.name ?? "Unavailable server",
                            }),
                        ],
                    }),
                    (0, a.jsx)(tD, { guildId: t, channelId: n }),
                    (0, a.jsx)(P.A, { expanded: c, placement: "trailing", className: tI.OW }),
                ],
            }),
            c &&
                (0, a.jsxs)("div", {
                    id: h,
                    className: tI.rf,
                    children: [
                        (0, a.jsx)(u.c, {}),
                        (0, a.jsxs)("div", {
                            className: tI.pV,
                            children: [
                                (0, a.jsx)(tT, { channelId: n, onGeneral: g }),
                                (0, a.jsx)(u.c, {}),
                                (0, a.jsxs)("div", {
                                    className: tI.qr,
                                    children: [
                                        (0, a.jsx)(x.$, {
                                            text: "Import archived threads\u2026",
                                            variant: "secondary",
                                            size: "sm",
                                            onClick: () => (0, tS.A)(n),
                                        }),
                                        (0, a.jsx)(t_, {
                                            guildId: t,
                                            channelId: n,
                                            name: r,
                                            isConfigured: s,
                                            lastChannel: l,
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
function tB() {
    return (0, a.jsx)(th.Z, {
        className: tI.Ie,
        children: (0, a.jsxs)(d.B, {
            gap: 12,
            align: "center",
            children: [
                (0, a.jsx)(g.D, { variant: "heading-md/semibold", children: "No Cap channels yet" }),
                (0, a.jsx)(p.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children: "Add a channel where Cap is set up to reply.",
                }),
                (0, a.jsx)(x.$, { text: "Add channel", size: "sm", onClick: () => (0, ty.A)() }),
            ],
        }),
    });
}
function tL(e) {
    let { onGeneral: t = () => {} } = e,
        n = (0, s.bG)([o.A], () => o.A.getChannels()),
        l = (0, s.bG)([o.A], () => o.A.getConfig()),
        [i, c] = r.useState(() => new Set()),
        u = r.useId();
    return (
        (0, s.bG)(
            [tp.A, tx.A],
            () =>
                n.map((e) => {
                    let { channelId: t, guildId: n } = e;
                    return [tp.A.getChannel(t), tx.A.getGuild(n)];
                }),
            [n],
            tu(),
        ),
        (0, a.jsx)("section", {
            "data-cap-tour-target": "channels",
            "aria-label": "Cap channels",
            children: (0, a.jsxs)(d.B, {
                gap: 20,
                children: [
                    (0, a.jsxs)("div", {
                        className: tI.wx,
                        children: [
                            (0, a.jsx)(d.B, {
                                gap: 4,
                                children: (0, a.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children:
                                        "Channels you can start Cap conversations from. Cap must already be set up to reply there.",
                                }),
                            }),
                            (0, a.jsx)(x.$, { text: "Add channel", size: "sm", onClick: () => (0, ty.A)() }),
                        ],
                    }),
                    (0, a.jsxs)(d.B, {
                        gap: 8,
                        children: [
                            n.map((e) => {
                                let { channelId: r, guildId: s } = e,
                                    o = tp.A.getChannel(r),
                                    d = tx.A.getGuild(s),
                                    h = null != o ? `#${(0, tm.m1)(o, tv.default, tg.A)}` : "Unavailable channel",
                                    m = i.has(r),
                                    p = l?.channels.some((e) => e.channelId === r),
                                    x = `${u}-${r}`;
                                return (0, a.jsx)(
                                    t$,
                                    {
                                        guildId: s,
                                        channelId: r,
                                        name: h,
                                        isConfigured: p,
                                        lastChannel: 1 === n.length,
                                        channel: o,
                                        guild: d,
                                        isExpanded: m,
                                        bodyId: x,
                                        onGeneral: t,
                                        onToggle: () =>
                                            c((e) => {
                                                let t = new Set(e);
                                                return (t.has(r) ? t.delete(r) : t.add(r), t);
                                            }),
                                    },
                                    r,
                                );
                            }),
                            0 === n.length && (0, a.jsx)(tB, {}),
                        ],
                    }),
                ],
            }),
        })
    );
}
function tM(e) {
    let { onGeneral: t } = e;
    return (0, a.jsx)(tL, { onGeneral: t });
}
var tP = n(858899),
    tR = n(957565),
    tO = n(34006),
    tz = n(711226),
    tU = n(192946),
    tG = n(665597);
let tV = Object.entries(tO.x9).sort((e, t) => {
    let [n] = e,
        [a] = t;
    return Number(a) - Number(n);
});
function tW(e) {
    let { config: t, state: n, savedAt: r } = e,
        { Icon: s, color: l } = (function (e) {
            switch (e) {
                case "outdated":
                    return { Icon: $.WarningIcon, color: "var(--text-feedback-warning)" };
                case "ready":
                    return { Icon: L.CircleCheckIcon, color: "var(--text-feedback-positive)" };
                default:
                    return { Icon: _.CircleQuestionIcon, color: "var(--text-muted)" };
            }
        })(n),
        i = "No configuration saved",
        o = "";
    return (
        null != t &&
            ((i = `Config v${t.version} \u00B7 ${"ready" === n ? "Valid" : "Update needed"}`),
            (o = null == r ? "Saved date unavailable" : `Saved ${new Date(r).toLocaleString()}`)),
        (0, a.jsx)("div", {
            className: tG.h5,
            children: (0, a.jsxs)(d.B, {
                direction: "horizontal",
                gap: 12,
                align: "center",
                children: [
                    (0, a.jsx)(s, { size: "md", color: l, "aria-hidden": !0 }),
                    (0, a.jsxs)(d.B, {
                        gap: 4,
                        children: [
                            (0, a.jsx)(p.E, { variant: "body-md/semibold", children: i }),
                            null != t &&
                                (0, a.jsx)(p.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: `${o} \u00B7 this build needs v8`,
                                }),
                        ],
                    }),
                ],
            }),
        })
    );
}
function tH() {
    return (0, a.jsxs)("div", {
        className: tG.o1,
        children: [
            (0, a.jsx)(x.$, { size: "sm", text: "Update config\u2026", onClick: tz.A }),
            (0, a.jsx)(x.$, {
                size: "sm",
                text: "Open setup doc",
                variant: "secondary",
                onClick: () => window.open(ex.r, "_blank", "noopener,noreferrer"),
            }),
        ],
    });
}
function tY(e) {
    let { config: t, summary: n } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(u.c, {}),
            (0, a.jsxs)(d.B, {
                gap: 12,
                children: [
                    (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "Current config" }),
                    (0, a.jsx)(p.E, {
                        variant: "mono-md/normal",
                        color: "text-muted",
                        selectable: !0,
                        className: tG.z,
                        children: n,
                    }),
                    (0, a.jsxs)("div", {
                        className: tG.o1,
                        children: [
                            (0, a.jsx)(x.$, {
                                size: "sm",
                                text: "Copy JSON",
                                variant: "secondary",
                                onClick: () =>
                                    (0, tR.C)(
                                        JSON.stringify(t, null, 2),
                                        () => (0, tP.P0)({ text: "Configuration copied", variant: "success" }),
                                        () => (0, tP.P0)({ text: "Could not copy. Try again.", variant: "critical" }),
                                    ),
                            }),
                            (0, a.jsx)(tk.Q, {
                                text: "Clear configuration",
                                variant: "critical",
                                textVariant: "body-sm/medium",
                                onClick: () =>
                                    (0, h.A)({
                                        title: "Clear Cap configuration?",
                                        subtitle:
                                            "Your conversations, projects, channels and drafts will stay saved. You'll need to paste a configuration to use Cap again.",
                                        confirmText: "Clear configuration",
                                        cancelText: "Cancel",
                                        variant: "critical",
                                        onConfirm: () => (0, ej.V7)(null),
                                    }),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function tq() {
    let e = (0, s.bG)([o.A], () => o.A.getConfig()),
        t = (0, s.bG)([o.A], () => o.A.getConfigSummary()),
        n = (0, s.bG)([o.A], () => o.A.getConfigState()),
        r = (0, s.bG)([o.A], () => o.A.getConfigSavedAt());
    return (0, a.jsxs)(d.B, {
        gap: 20,
        children: [
            (0, a.jsx)(tW, { config: e, state: n, savedAt: r }),
            (0, a.jsx)(tU.A, { config: e }),
            (0, a.jsx)(tH, {}),
            null != e && (0, a.jsx)(tY, { config: e, summary: t }),
        ],
    });
}
var tF = n(805086);
function tK() {
    return (0, a.jsx)(d.B, {
        gap: 24,
        children: (0, a.jsxs)(ev.l, {
            onSubmit: (e) => e.preventDefault(),
            children: [
                (0, a.jsx)(tF.w, {}),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(tX, {}),
                (0, a.jsx)(u.c, {}),
                (0, a.jsx)(tZ, {}),
            ],
        }),
    });
}
function tX() {
    let e = (0, s.bG)([o.A], () => o.A.isPinned());
    return (0, a.jsx)(m.d, {
        label: "Pin Cap to the server list",
        description: "When off, open Cap from the window header.",
        checked: e,
        onChange: ej.zW,
    });
}
function tZ() {
    let e = (0, s.bG)([o.A], () => o.A.shouldOpenCapThreadsInCapArea());
    return (0, a.jsx)(m.d, {
        label: "Open Cap threads in the Cap area",
        description:
            "Conversations already in Cap open there automatically. Open in server always takes you to the server.",
        checked: e,
        onChange: ej.gS,
    });
}
var tJ = n(400298),
    tQ = n(609959);
function t0(e) {
    let { count: t } = e;
    return 1 === Math.abs(t) ? `${t.toLocaleString("en-US")} day` : `${t.toLocaleString("en-US")} days`;
}
let t1 = [
    "Cap channels",
    "Add channel",
    "Remove channel",
    "forum",
    "server",
    "Start new conversations",
    "In channel",
    "In a thread",
    "In a private thread",
    "Use global default",
];
function t2() {
    let e = (0, s.yK)([o.A, tp.A, tv.default, tg.A], () =>
        o.A.getChannels().flatMap((e) => {
            let t = tp.A.getChannel(e.channelId);
            return [...(null == e.label ? [] : [e.label]), ...(null == t ? [] : [(0, tm.m1)(t, tv.default, tg.A)])];
        }),
    );
    return [...(0, el.JJ)(t1), ...e];
}
let t3 = {
    CapSendModeSetting: tF.w,
    CapAutoJumpSetting: tZ,
    CapPinnedSetting: tX,
    CapSettingsHistory: function () {
        let e = (0, s.bG)([o.A], () => (0, tQ.tV)(o.A.getDetailsHistorySettings()));
        function t(t) {
            (0, ej.YS)({ ...e, ...t });
        }
        return (0, a.jsxs)(d.B, {
            gap: 12,
            children: [
                (0, a.jsx)(f.l, {
                    label: "Events per conversation",
                    selectionMode: "single",
                    value: e.maxEvents,
                    options: [100, 250, 500].map((e) => ({ id: String(e), value: e, label: String(e) })),
                    onSelectionChange: (e) => t({ maxEvents: e }),
                }),
                (0, a.jsx)(f.l, {
                    label: "Time window",
                    selectionMode: "single",
                    value: e.days ?? 0,
                    options: [
                        { id: "30", value: 30, label: t0({ count: 30 }) },
                        { id: "90", value: 90, label: t0({ count: 90 }) },
                        { id: "0", value: 0, label: "Forever" },
                    ],
                    onSelectionChange: (e) => t({ days: 0 === e ? null : e }),
                }),
                (0, a.jsx)(p.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children:
                        "Saved and synced. Oldest events are pruned when either limit is reached. Increasing limits grows the sync payload.",
                }),
            ],
        });
    },
    ProjectStyle: function () {
        return (0, a.jsx)(ti, { children: (0, a.jsx)(e6, {}) });
    },
    ListDensity: function () {
        return (0, a.jsx)(ti, { children: (0, a.jsx)(eC, {}) });
    },
    CapSettingsChangelog: function () {
        return (0, a.jsxs)(d.B, {
            gap: 16,
            children: [
                (0, a.jsx)(g.D, { variant: "heading-sm/semibold", children: "Changelog" }),
                tV.map((e) => {
                    let [t, n] = e;
                    return (0, a.jsxs)(
                        d.B,
                        {
                            gap: 8,
                            children: [
                                (0, a.jsx)(p.E, { variant: "body-md/semibold", children: `Version ${t}` }),
                                n.map((e) =>
                                    (0, a.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: e }, e),
                                ),
                            ],
                        },
                        t,
                    );
                }),
            ],
        });
    },
    CapSettingsSyncPreferences: F,
    CapSettingsSyncDevice: K,
    CapSettingsSyncMessage: X,
    CapSettingsSyncFiles: Z,
    CapSettingsSyncAdvanced: J,
};
function t8() {
    return (0, a.jsx)(tM, { onGeneral: () => (0, es.navigateCapSettings)("general") });
}
function t4(e, t, n) {
    let { title: a } = el.Tl[e];
    return (0, em.i4)((0, el.Vm)(`${e}-nav`), {
        useTitle: () => a,
        icon: t,
        buildLayout: () => [
            (0, em.t_)((0, el.Vm)(e), {
                useTitle: () => a,
                decoration: "appearance" === e ? { type: ep.t9.STRONGLY_DISCOURAGED_CUSTOM, component: to } : void 0,
                buildLayout: () =>
                    (0, el.OU)(e).map((e) => {
                        let { id: t, title: a, description: r, contents: s } = e;
                        return (0, em.zZ)((0, el.Vm)(t), {
                            ...(null == a
                                ? {}
                                : {
                                      useTitle: () => a,
                                      useSubnavLabel: () => a,
                                      useSubtitle: null == r ? void 0 : () => r,
                                  }),
                            buildLayout: () =>
                                s.map((e) =>
                                    (function (e, t) {
                                        let { id: n, component: a, terms: r } = e,
                                            s = "primary" === a ? t : t3[a];
                                        return (0, em.E2)((0, el.Vm)(n), {
                                            Component: s,
                                            useSearchTerms: "channels" === r ? t2 : () => r,
                                        });
                                    })(e, n),
                                ),
                        });
                    }),
            }),
        ],
    });
}
var t6 = n(346029),
    t5 = n(427037);
function t7(e) {
    let { initialSection: t, ...n } = e,
        { onClose: d } = n,
        [u, h] = r.useState(""),
        m = r.useCallback(() => h(""), []),
        p = r.useMemo(() => ({ query: u, setQuery: h }), [u]),
        x = (0, s.bG)([o.A], () => o.A.getConfigState()),
        [g, v] = r.useState(() => (0, es.P)(t ?? ("outdated" === x ? "configuration" : "general"))),
        y = n.transitionState === l.ip.HIDDEN,
        f = (0, t5.A)(y),
        j = r.useMemo(() => {
            let e, t;
            return (
                (e = (function (e, t) {
                    async function n() {
                        (await t(), await (0, tJ.gX)(), (0, eg.J)());
                    }
                    return (0, em.i4)((0, el.Vm)("help-nav"), {
                        useTitle: () => el.Tl.help.title,
                        icon: _.CircleQuestionIcon,
                        buildLayout: () => [
                            (0, em.t_)((0, el.Vm)("help"), {
                                useTitle: () => el.Tl.help.title,
                                buildLayout: () => [
                                    (0, em.zZ)((0, el.Vm)("help-content"), {
                                        buildLayout: () => [
                                            (0, em.Tf)((0, el.Vm)("tour"), {
                                                useTitle: () => "Cap Coordinator tour",
                                                useSubtitle: () =>
                                                    "Learn your way around conversations, projects and Details.",
                                                useLabel: () => "Take the tour",
                                                useDisabled: () => "ready" !== e,
                                                onClick: n,
                                            }),
                                            (0, em.Tf)((0, el.Vm)("document"), {
                                                useTitle: () => "Setup document",
                                                useSubtitle: () =>
                                                    "Get the latest configuration and setup instructions.",
                                                useLabel: () => "Open setup doc",
                                                useVariant: () => "secondary",
                                                onClick: () => {
                                                    window.open(ex.r, "_blank", "noopener,noreferrer");
                                                },
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                })(x, d)),
                ((t = t4("configuration", eh.AngleBracketsIcon, tq)).usePersistentBadge =
                    "outdated" === x ? () => ({ badgeType: ep.Xi.WARNING }) : void 0),
                (0, em.Hr)({
                    buildLayout: () => [
                        (0, em.WI)((0, el.Vm)("navigation"), {
                            useTitle: () => "Cap settings",
                            buildLayout: () => [
                                t4("general", ei.SettingsIcon, tK),
                                t4("appearance", eo.PaintPaletteIcon, e4),
                                t4("automations", ec.MagicWandIcon, tc),
                                t4("channels", ed.HashmarkIcon, t8),
                                t,
                                t4("sync", B.RefreshIcon, er),
                            ],
                        }),
                        (0, em.WI)((0, el.Vm)("help-section"), {
                            useTitle: () => el.Tl.help.title,
                            buildLayout: () => [
                                e,
                                (0, em.i4)((0, el.Vm)("setup-doc"), {
                                    useTitle: () => "Setup doc \u2197",
                                    icon: eu.BookIcon,
                                    onClick: () => {
                                        window.open(ex.r, "_blank", "noopener,noreferrer");
                                    },
                                    buildLayout: () => [],
                                }),
                            ],
                        }),
                    ],
                })
            );
        }, [x, d]);
    return (0, c.L)() && !y && f
        ? (0, a.jsx)("div", {
              "data-cap-settings-modal": !0,
              children: (0, a.jsx)(t6.rJ.Provider, {
                  value: p,
                  children: (0, a.jsx)(ea, {
                      visible: g.startsWith((0, el.Vm)("sync")),
                      children: (0, a.jsx)(i.A, {
                          ...n,
                          "aria-label": "Cap settings",
                          partialRoot: j,
                          searchBar: t6.RB,
                          searchQuery: u,
                          clearSearchQuery: m,
                          emptyState: t6.e4,
                          target: g,
                          defaultTarget: (0, el.Vm)("general"),
                          onViewChange: v,
                      }),
                  }),
              }),
          })
        : null;
}
