r.d(e, { default: () => C });
var n = r(477900),
    l = r(582128),
    i = r(620632),
    a = r(906018),
    u = r(404938),
    s = r(289873),
    o = r(834730),
    c = r(652215),
    f = r(692768),
    d = r(948468),
    h = r(362286),
    p = r(874745),
    y = r(792996),
    g = r(520087);
function S(t) {
    if (t instanceof i.oh) {
        if (404 === t.status) return "unavailable";
        if (429 === t.status) return "rate_limited";
    }
    return "network";
}
function k(t, e) {
    switch (t) {
        case "unavailable":
            return y.intl.string(p.default.webc9u);
        case "rate_limited":
            return y.intl.string(p.default.OslXYm);
        case "network":
            return y.intl.string(e ? p.default.XQNwbP : p.default["0B5BDf"]);
    }
}
function m(t, e) {
    return { page: t, request: (0, f.oC)(t), errors: t.errors, responseCount: e };
}
function C(t) {
    let { surveyId: e, title: r, transitionState: f, onClose: C } = t,
        [b, w] = l.useState(null),
        [E, v] = l.useState(!0),
        [x, j] = l.useState(!1),
        [N, R] = l.useState(null),
        P = l.useRef(!0),
        _ = l.useRef(null);
    l.useEffect(
        () => (
            (P.current = !0),
            () => {
                P.current = !1;
            }
        ),
        [],
    );
    let q = l.useCallback(async () => {
        (v(!0), R(null));
        try {
            let t = await (async function (t) {
                let e = await i.Bo.post({ url: c.Rsh.SURVEY_SESSION(t), rejectWithError: !0 });
                return a.bI.fromJson(e.body, { ignoreUnknownFields: !0 });
            })(e);
            P.current && w(m(t, 0));
        } catch (t) {
            P.current && R(S(t));
        } finally {
            P.current && v(!1);
        }
    }, [e]);
    l.useEffect(() => {
        q();
    }, [q]);
    let B = b?.responseCount;
    l.useEffect(() => {
        _.current?.getScrollerNode()?.scrollTo({ top: 0 });
    }, [B]);
    let I = l.useCallback((t) => {
            _.current = null != t && "getScrollerNode" in t ? t : null;
        }, []),
        U = null != r && "" !== r ? r : y.intl.string(p.default["2HrkOr"]),
        O = { variant: "secondary", text: y.intl.string(p.default["4LP8Gn"]), onClick: C };
    if (null == b) {
        let t = "network" === N;
        return (0, n.jsx)(u.a, {
            transitionState: f,
            onClose: C,
            size: "md",
            title: U,
            actions: t && !E ? [O, { variant: "primary", text: y.intl.string(p.default.TJmuBy), onClick: q }] : [O],
            children: (0, n.jsx)("div", {
                className: g.h,
                "aria-live": "polite",
                children:
                    E || null == N
                        ? (0, n.jsx)(s.y, { "aria-label": y.intl.string(p.default["3XUf3j"]) })
                        : (0, n.jsx)(o.E, { variant: "body-md/normal", color: "text-default", children: k(N, !1) }),
            }),
        });
    }
    let { page: J, request: L, errors: T } = b,
        X = (function (t) {
            let { status: e } = t;
            return e === a.Ph.COMPLETE || e === a.Ph.ENDED;
        })(J);
    return (0, n.jsx)(u.a, {
        transitionState: f,
        onClose: C,
        size: "md",
        title: U,
        scrollerRef: I,
        notice: null != N ? { type: "critical", role: "alert", message: k(N, !0) } : void 0,
        actions: X
            ? [{ variant: "primary", text: y.intl.string(p.default["4LP8Gn"]), onClick: C }]
            : [
                  {
                      variant: "primary",
                      text: y.intl.string((0, h.w)(J) ? p.default.GyKIes : p.default["LH/X6e"]),
                      loading: x,
                      onClick: async function () {
                          if (null == b || x) return;
                          R(null);
                          let t = (0, d.o)(b.page, b.request);
                          if (t.length > 0) return void w({ ...b, errors: t });
                          j(!0);
                          try {
                              let t = await (async function (t, e) {
                                  let r = await i.Bo.post({
                                      url: c.Rsh.SURVEY_SESSION_SUBMIT(t),
                                      body: a.S3.toJson(e, { useProtoFieldName: !0 }),
                                      rejectWithError: !0,
                                  });
                                  return a.bI.fromJson(r.body, { ignoreUnknownFields: !0 });
                              })(e, b.request);
                              P.current && w(m(t, b.responseCount + 1));
                          } catch (t) {
                              P.current && R(S(t));
                          } finally {
                              P.current && j(!1);
                          }
                      },
                  },
              ],
        children: (0, n.jsx)(
            h.N,
            {
                page: J,
                request: L,
                onRequestChange: (t) => w((e) => (null != e ? { ...e, request: t } : e)),
                errors: T,
            },
            b.responseCount,
        ),
    });
}
