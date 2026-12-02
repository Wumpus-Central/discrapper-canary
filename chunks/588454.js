var i = n(477900),
    r = n(582128),
    a = n(613412),
    s = n(989395);
function l(e) {
    let { trackingProps: t } = e;
    return (
        r.useContext(s.A)(
            {
                type: t.impressionType ?? a.ImpressionTypes.MODAL,
                name: t.impression?.impressionName,
                properties: t.impression?.impressionProperties,
            },
            { disableTrack: t.disableTrack },
        ),
        null
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { trackingProps: t } = e;
            return null != t ? (0, i.jsx)(l, { trackingProps: t }) : null;
        },
    },
);
