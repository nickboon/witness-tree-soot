export default class UI {
    static setKeyDownListener = function(keyCode, action, shiftAction) {
        window.addEventListener('keydown', function(event) {
            if (shiftAction && event.keyCode === keyCode && event.shiftKey) {
                event.preventDefault();
                shiftAction();
            } else if (event.keyCode === keyCode) {
                event.preventDefault();
                action();
            }
        });
    }

    static setAllKeysUpListener = function(action) {
        window.addEventListener('keyup', function() {
            action();
        });
    }
}
