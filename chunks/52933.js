var t = n(477900),
    l = n(503698),
    a = n.n(l),
    i = n(805251),
    r = n(866665),
    c = n(366605),
    d = n(431527),
    o = n(890283),
    u = n(422844),
    m = n(691060),
    h = n(376310),
    x = n(746080),
    g = n(146587),
    j = n(240103);
function v(e) {
    let { channel: s, isNew: n } = e,
        t = (0, m.kt)(s),
        l = t.slice(void 0, 3),
        a = t.slice(3),
        i = t.length > 3 ? t.length - 3 : 0,
        r = s.hasFlag(x.lx.PINNED),
        c = l.length > 0 || r || n;
    return {
        shownTags: l,
        remainingTags: a,
        moreTagsCount: i,
        isPinned: r,
        shouldRenderTagsRow: c,
        forumPostContainsTags: t.length > 0,
    };
}
n.d(
    s,
    {},
    {
        Ay: function (e) {
            let { channel: s, isNew: n, tagsClassName: l, overflowClassName: m, className: x } = e,
                {
                    shownTags: A,
                    remainingTags: f,
                    moreTagsCount: N,
                    isPinned: y,
                    shouldRenderTagsRow: p,
                } = v({ channel: s, isNew: n }),
                { enabled: b } = o.A.useConfig({ location: "forum-post-tags" }),
                { tagFilter: C } = (0, u.R)(s.id),
                M = (0, h.cq)(A);
            return p
                ? (0, t.jsxs)("div", {
                      className: a()(j._A, x),
                      children: [
                          n
                              ? (0, t.jsx)("div", {
                                    className: j.Ad,
                                    children: (0, t.jsx)(i.E, { type: "new", variant: "primary" }),
                                })
                              : null,
                          y &&
                              (0, t.jsx)("div", {
                                  className: j.Ne,
                                  children: (0, t.jsx)(r.m, {
                                      text: g.intl.string(g.t["1QLRYb"]),
                                      children: (0, t.jsx)(c.PinIcon, {
                                          size: "custom",
                                          width: 16,
                                          height: 16,
                                          color: "white",
                                      }),
                                  }),
                              }),
                          b
                              ? (0, t.jsx)(d.C, {
                                    variant: "filter",
                                    label: g.intl.string(g.t["P/y+sj"]),
                                    items: M,
                                    size: "xs",
                                })
                              : A.map((e) =>
                                    (0, t.jsx)(
                                        h.Ay,
                                        { tag: e, size: h.Ay.Sizes.SMALL, className: a()(l, { [j.At]: C.has(e.id) }) },
                                        e.id,
                                    ),
                                ),
                          N > 0
                              ? (0, t.jsx)(h.q6, {
                                    tags: f,
                                    count: N,
                                    size: h.Ay.Sizes.SMALL,
                                    useManaTagGroup: b,
                                    className: m,
                                })
                              : null,
                      ],
                  })
                : null;
        },
        BA: v,
    },
);
