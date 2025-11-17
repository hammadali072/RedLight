import React from 'react';
import './themeBtn.scss';

function ThemeBtn(props) {
    return (
        <button className={props.ButtonClass}>
            <span>{props.ButtonText}</span>
        </button>
    )
}

export default ThemeBtn
