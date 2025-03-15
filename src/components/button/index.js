import React, { useEffect, useState } from "react";
import "./index.scss";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";

export const FocusableButton = ({
  focusable=true,
  title,
  className,
  onClick,
  isFocused,
  focusKey,
  children,
}) => {
  if (className == null || className == "") {
    className = "button-style-default";
  }
  const focusSetting={
    focusable: focusable,
    onBlur: () => {
        ref?.current?.blur();
    },
    onEnterPress: () => {
      onClick();
    },
  }
  if(focusKey){
    focusSetting.focusKey=focusKey;
  }
  const { ref, focusSelf, focused } = useFocusable(focusSetting);

  useEffect(() => {
    if (isFocused) {
      setTimeout(() => {
        focusSelf();
      }, 2);
    }
  }, [focusSelf]);

  return (
    <button
      className={
        focused
          ? className + " button-focused"
          : className + " button-secondary"
      }
      style={focused ? { border: "1px solid #fff" } : {}}
      onClick={onClick}
      ref={ref}
    >
      {children}
    </button>
  );
};
