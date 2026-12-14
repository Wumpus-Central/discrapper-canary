var i = n(516288);
let r = { enroll: "enroll", publish: "publish", link: "link-app" },
    l = Object.keys(r),
    a = {
        enroll: i.k.PUBLISH_ENROLL_APPROVAL_REQUIRED,
        publish: i.k.PUBLISH_APPROVAL_REQUIRED,
        link: i.k.PUBLISH_LINK_APPROVAL_REQUIRED,
    };
n.d(
    t,
    {},
    {
        TU: a,
        dd: function (e, t) {
            return (
                "string" == typeof t &&
                Object.prototype.hasOwnProperty.call(r, t) &&
                "string" == typeof e &&
                RegExp(
                    `^https://[a-z0-9.-]+/${r[t]}/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$`,
                ).test(e)
            );
        },
        jV: function (e) {
            return l.find((t) => e.includes(`/${r[t]}/`)) ?? "publish";
        },
    },
);
