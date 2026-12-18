var n = i(855986),
    s = i(290595),
    l = i(171316),
    u = i(419954),
    A = i(153488),
    r = i(975571),
    a = i(780964),
    d = i(972737),
    c = i(652215),
    S = i(146587);
let T = (0, u.zD)(a.WebUserSettings.DATA_USAGE_PERSONALIZATION_SETTING, {
    useTitle: () => S.intl.string(S.t.MNKzyg),
    useSubtitle: () =>
        S.intl.format(S.t["2SiYln"], { helpdeskArticle: r.A.getArticleURL(c.MVz.DATA_USED_FOR_RECOMMENDED) }),
    useValue: function () {
        return (0, n.bG)([A.A], () => A.A.hasConsented(c.YAq.PERSONALIZATION));
    },
    setValue: function (t) {
        t
            ? (0, s.U)([c.YAq.PERSONALIZATION], []).catch(d.i)
            : (0, d.O)({
                  header: S.intl.string(S.t["9SNpzv"]),
                  confirmText: S.intl.string(S.t["9g5UGw"]),
                  cancelText: S.intl.string(S.t["+ZLPw9"]),
                  onConfirm: () => {
                      (0, s.U)([], [c.YAq.PERSONALIZATION]).catch(d.i);
                  },
                  body: S.intl.string(S.t.gJvDDh),
              });
    },
    useDisabled: l.uM,
});
i.d(e, {}, { _: T });
