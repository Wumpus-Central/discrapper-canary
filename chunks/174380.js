var o = a(914854);
let r = {
    open: { Icon: o.C0, color: "text-feedback-positive", label: "Open", chipVariant: "greenLight" },
    draft: { Icon: o.bD, color: "text-muted", label: "Draft", chipVariant: "grayLight" },
    merged: { Icon: o.mm, color: "custom-cap-pr-merged", label: "Merged", chipVariant: "grayLight" },
    closed: { Icon: o.wt, color: "text-feedback-critical", label: "Closed", chipVariant: "redLight" },
    unknown: { Icon: o.C0, color: "text-muted", label: "Unknown state", chipVariant: "grayLight" },
};
a.d(
    t,
    {},
    {
        a: function (e) {
            return r[e];
        },
    },
);
