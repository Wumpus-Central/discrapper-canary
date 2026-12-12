var r = n(516288);
let l = { enroll: "enroll", publish: "publish", link: "link-app" },
    i = Object.keys(l),
    s = {
        enroll: r.k.PUBLISH_ENROLL_APPROVAL_REQUIRED,
        publish: r.k.PUBLISH_APPROVAL_REQUIRED,
        link: r.k.PUBLISH_LINK_APPROVAL_REQUIRED,
    };
n.d(
    t,
    {},
    {
        TU: s,
        dd: function (e, t) {
            return (
                "string" == typeof t &&
                Object.prototype.hasOwnProperty.call(l, t) &&
                "string" == typeof e &&
                RegExp(
                    `^https://[a-z0-9.-]+/${l[t]}/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$`,
                ).test(e)
            );
        },
        jV: function (e) {
            return i.find((t) => e.includes(`/${l[t]}/`)) ?? "publish";
        },
    },
);
