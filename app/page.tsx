import styles from "./page.module.css";
import CustomDropDown from "@/components/custom-dropdown/custom-dropdown";
import { List } from "@/objects/objects";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <CustomDropDown list={List} />
      </main>
    </div>
  );
}
