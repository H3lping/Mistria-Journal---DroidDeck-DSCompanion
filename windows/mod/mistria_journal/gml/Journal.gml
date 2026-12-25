function mistria_journal_tick() {
    var _rt = global.__mistria_journal;
    _rt.tick += 1;
    if (_rt.tick mod 12 != 0) return;
    var _msg = {v:1, seq:_rt.tick, playing:0, px:0, py:0};
    if (instance_exists(obj_ari)) {
        var _p = instance_find(obj_ari, 0);
        _msg.playing = 1;
        _msg.px = round(_p.x);
        _msg.py = round(_p.y);
    }
    if (_msg.playing == _rt.active && _msg.px == _rt.px && _msg.py == _rt.py && _rt.tick - _rt.sent < 60) return;
    _rt.active = _msg.playing;
    _rt.px = _msg.px;
    _rt.py = _msg.py;
    _rt.sent = _rt.tick;
    save_json_file(mmapi_config_dir("mistria_journal") + "/position.json", _msg);
}
mmapi_mod_declare("mistria_journal", "0.6.0");
if (global[$ "__mistria_journal"] == undefined) {
    global.__mistria_journal = {tick:0, active:-1, px:0, py:0, sent:0};
    mmapi_register(mistria_journal_tick);
}
