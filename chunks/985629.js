var i = e(477900),
    l = e(404598),
    a = e(866665),
    r = e(414499),
    s = e(359549),
    o = e(139286),
    c = e(939496),
    u = e(993401),
    d = e(996988),
    A = e(146587);
e.d(
    n,
    {},
    {
        A: function (t) {
            let { application: n, analyticsLocations: e, onAction: x, onClose: _ } = t,
                { themeType: p } = (0, c.E)(),
                f = (0, s.Ay)({ application: n, analyticsLocations: e });
            return ((0, o.A)(
                {
                    name: l.ImpressionNames.CLOUD_PLAY_CTA,
                    type: l.ImpressionTypes.VIEW,
                    properties: { location_stack: e },
                },
                { disableTrack: null == f },
                [f],
            ),
            null == f)
                ? null
                : (0, i.jsx)(a.m, {
                      text: A.intl.string(A.t.JVwWva),
                      position: "top",
                      children: (0, i.jsx)(u.FD, {
                          icon: r.CloudIcon,
                          text: A.intl.string(A.t["jaYS/h"]),
                          size: "sm",
                          onClick: (t) => {
                              (t.stopPropagation(), x?.({ action: "PRESS_CLOUD_PLAY_BUTTON" }), f(), _?.());
                          },
                          fullWidth: p !== d.d.MODAL_V2,
                      }),
                  });
        },
    },
);
