import { Basket } from "../../../features/popover/ui/Basket";
import { Logo } from "../../../shared/ui/Logo";
import styles from "./Header.module.scss";

export function Header() {
  return (
    <div className={styles.headerBox}>
      <header className={styles.header}>
        <Logo />
        <Basket />
      </header>
    </div>
  );
}
