import React, { useContext } from "react";
import Logo from "../Elements/Logo";
import { ThemeContext } from "../../context/themeContext";

function AuthLayout(props) {
  const { children, title } = props;
  const { theme } = useContext(ThemeContext);

  return (
    <main
      className={`flex min-h-screen w-full items-center justify-center bg-main-bg px-4 py-10 ${theme.name}`}
    >
      <div className="w-full max-w-sm">
        <Logo />

        {title && (
          <h1 className="mt-6 text-center text-xl font-bold text-defaultBlack">
            {title}
          </h1>
        )}

        <div className="mt-8">{children}</div>
      </div>
    </main>
  );
}

export default AuthLayout;
