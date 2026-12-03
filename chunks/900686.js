var i = n(582128),
    a = n(522579),
    l = n(77729),
    s = n(723702);
class o extends i.Component {
    getFileContents() {
        let { fileContents: e } = this.props;
        return ("function" == typeof e && (e = e()), e);
    }
    handleFileDownload = (e) => {
        e.preventDefault();
        let t = this.getFileContents(),
            { fileName: n, onDownload: i } = this.props;
        (s.isPlatformEmbedded ? this.downloadNative(t, n) : this.downloadHtml5(t, n), i?.());
    };
    downloadNative(e, t) {
        l.A.fileManager.saveWithDialog(e, t);
    }
    downloadHtml5(e, t) {
        let n = new Blob([e], { type: this.props.contentType });
        (0, a.saveAs)(n, t);
    }
    render() {
        let { children: e } = this.props,
            t = i.Children.only(e);
        return i.cloneElement(t, { onClick: this.handleFileDownload });
    }
}
n.d(t, {}, { A: o });
