"use client";

import { useState } from "react";
import style from "./custom-dropdown.module.css";
import Image from "next/image";
import { CustomDropDownType, SelectedItemType } from "@/models/model";

export default function CustomDropDown({ list }: CustomDropDownType) {
  const [openDropDown, setOpenDropDown] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<SelectedItemType | null>(
    null
  );

  function SelectItem(val: SelectedItemType) {
    setSelectedItem(val);
    setOpenDropDown(false);
  }

  return (
    <section className={style.container}>
      <div
        className={`${
          !openDropDown
            ? style.selectedContainer
            : style.selectedContainerSelect
        }`}
        onClick={() => {
          setOpenDropDown(!openDropDown);
        }}
      >
        <div className={style.selectedItem}>
          {selectedItem == null ? (
            "-----"
          ) : (
            <>
              <p>{selectedItem?.text}</p>
              <Image
                src={selectedItem?.img}
                width={20}
                height={20}
                alt={selectedItem?.text}
              />
            </>
          )}
        </div>
        <Image
          src="/icons/chevron-down.svg"
          width={20}
          height={20}
          alt="lobox"
        />
      </div>
      {openDropDown && (
        <div className={style.listContainer}>
          {list?.map((val: SelectedItemType) => (
            <div
              className={
                selectedItem == val ? style.selectedEachItem : style.eachItem
              }
              onClick={() => {
                SelectItem(val);
              }}
              key={val?.value}
            >
              <div>
                <span>{val?.text}</span>
                <Image src={val?.img} width={20} height={20} alt={val?.text} />
              </div>
              {selectedItem == val && (
                <Image
                  src="/icons/check-mark.svg"
                  width={20}
                  height={20}
                  alt="lobox"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
