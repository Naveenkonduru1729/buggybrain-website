const D = 'https://gate2027.iitm.ac.in/static/doc/download/';
/** Links from the official download page, read on 31 December 2026. We link to the files and never copy them. */
export const PAPERS: { id: string; name: string; paper: string; key: string }[] = [
  { id: '2026-1', name: 'GATE 2026, CS paper 1', paper: `${D}2026/QPs/CS1.pdf`, key: `${D}2026/Keys/CS1_Keys.pdf` }, { id: '2026-2', name: 'GATE 2026, CS paper 2', paper: `${D}2026/QPs/CS2.pdf`, key: `${D}2026/Keys/CS2_Keys.pdf` },
  { id: '2025-1', name: 'GATE 2025, CS paper 1', paper: `${D}2025/CS12025.pdf`, key: `${D}2025_Key/CS1_Keys.pdf` }, { id: '2025-2', name: 'GATE 2025, CS paper 2', paper: `${D}2025/CS22025.pdf`, key: `${D}2025_Key/CS2_Keys.pdf` },
  { id: '2024-1', name: 'GATE 2024, CS paper 1', paper: `${D}2024/CS124S5.pdf`, key: `${D}2024/CS1FinalAnswerKey.pdf` }, { id: '2024-2', name: 'GATE 2024, CS paper 2', paper: `${D}2024/CS224S6.pdf`, key: `${D}2024/CS2FinalAnswerKey.pdf` },
  { id: '2023', name: 'GATE 2023, CS', paper: `${D}2023/cs_2023.pdf`, key: `${D}Answer_keys2023/CS_ANS_GATE2023.pdf` }, { id: '2022', name: 'GATE 2022, CS', paper: `${D}2022/cs_2022.pdf`, key: `${D}Answer_keys2022/cs_2022.pdf` }, { id: '2021', name: 'GATE 2021, CS', paper: `${D}2021/cs_2021.pdf`, key: `${D}Answer_keys2021/cs_merged_2021.pdf` },
];
