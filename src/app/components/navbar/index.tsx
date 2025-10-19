"use client";
import { Logo } from "@/assests/icon";
import styles from "./navbar.module.scss";

export const Navbar = () => {

  return (
    <div>
      <section className={styles.Navbar}>
        <Logo />
      </section>
    </div>
  );
};

