import { Sample } from "../Sample"
import { MemberArticleType, MemberCertificateType, MemberInternType, MemberParticipateType, MemberCompetitionExperienceType, MemberPresentationType,MemberZeroDayType} from "../../type/MemberCertificateType"

export const YuericMemberPage = () => {
    const bio = "我是劉章佑。"
    const certificates: MemberCertificateType[] = [
        {
            title: "iPAS 資訊安全工程師-初級能力鑑定",
            datetime: "2025.12.31"
        },
        {
            title: "iPAS 資訊安全工程師-中級能力鑑定",
            datetime: "2026.6.30"
        }
    ]
    const competitionExperiences: MemberCompetitionExperienceType[] = [
        {
            title: "2024 CGGC 網路守護者挑戰賽CTF ",
            result: "",
            datetime: "2024.11.02 ~ 2024.11.04"
        },
        {
            title: "113年度資安技能金盾獎",
            result: "",
            datetime: "2024.10.12"
        },
        {
			title: "TSC CTF 2025",
			result: "Player Name: Yu, Rank: 138/509",
			datetime: "2025/01/15 ~ 2025/01/16",
		},
        {
			title: "pico CTF 2025",
			result: "Team Name: Yueric, Rank: 1000/10460",
			datetime: "2025/03/08 ~ 2025/03/18",
		},
        {
			title: "AIS3 Pre-exam CTF 2025",
			result: "Player Name: Yueric, Rank: 215/344",
			datetime: "2025/05/24 ~ 2025/05/26",
		},
        {
			title: "Just CTF 2025",
			result: "Player Name: Yueric, Rank: 181/1592",
			datetime: "2025/08/02 ~ 2025/08/03",
		},
        {
			title: "HITCON CTF 2025",
			result: "Player Name: Yueric, Rank: 62/1289",
			datetime: "2025/08/22 ~ 2025/08/24",
		},
        {
			title: "AEGIS 2025 (神盾盃初賽)",
			result: "Team Name: 在小小的實驗室裡挖阿挖阿挖, Rank: 7/40",
			datetime: "2025/09/27",
		},
        {
            title: "114年度資安技能金盾獎",
            result: "進決賽",
            datetime: "2025.10.18"
        },
        {
			title: "AIS3 EOF 2026 (初賽)",
			result: "Team Name: NTUT_ba1si, Rank: 33/82",
			datetime: "2025/12/20 ~ 2025/12/22",
		},
        {
			title: "pico CTF 2026",
			result: "Team Name: NTUT_is1ab, Rank: 261/8747",
			datetime: "2026/03/10 ~ 2026/03/20",
		},
        {
			title: "Dawg CTF 2026",
			result: "Team Name: NTUT_is1ab, Rank: 430/1108",
			datetime: "2026/04/11 ~ 2026/04/13",
		},
        {
			title: "AIS3 Pre-exam CTF 2026",
			result: "Player Name: Yueric, Rank: 59/329",
			datetime: "2026/05/16 ~ 2026/05/18",
		},
        {
            title: "L3akCTF 2026",
			result: "Team Name: CHW, Rank: 25/710",
			datetime: "2026/08/01 ~ 2026/08/03",
        },
        {
            title: "AEGIS 2026 (神盾盃初賽)",
			result: "Team Name: oO卍乂 煞氣a Is1ab 乂卍Oo, Rank: 27/56",
			datetime: "2026/09/17 ~ 2026/09/19",
        },
        {
            title: "115年度資安技能金盾獎",
            result: "",
            datetime: "2026.10.17"
        },
        {
			title: "HITCON CTF 2026",
			result: "Player Name: HackerS1r1ab, Rank: 12/1541",
			datetime: "2026/10/23 ~ 2026/10/25",
		},
        {
			title: "AIS3 EOF 2027 (初賽)",
			result: "Team Name: ntut_is1ab, Rank: 27/78",
			datetime: "2026/12/19 ~ 2026/12/21",
		},

    ]
    const participates: MemberParticipateType[] = [
        {
            title: "115 年度教育體系資安攻防演練 - 攻擊手",
            datetime: "2026.07.07 - 2026.09.17"
        },
        {
            title: "第十一屆臺灣好厲駭 高階學員培訓",
            datetime: "2026.09 ~ now"
        },
        {
            title: "HITCON CMT 2026",
            datetime: "2026.08.21 ~ 2026.08.22"
        },
        {
            title: "2026 AIS3 新型態資安暑期課程",
            datetime: "2026.07.20 ~ 2026.07.26"
        },
        {
            "title": "CYBERSEC 2026 會眾",
            "datetime": "2026"
        },
        {
            title: "第十屆臺灣好厲駭 高階學員培訓",
            datetime: "2025.09 ~ 2026.08"
        },
        {
            title: "第九屆臺灣好厲駭 高階學員培訓",
            datetime: "2024.09 ~ 2025.08"
        },
        {
            title: "DEVCORE CONFERENCE 2024",
            datetime: "2024.03.16"
        },
    ]
    const internExperiences: MemberInternType[] = []
    const journals: MemberArticleType[] = []
    const conferences: MemberArticleType[] = []
    const techConfs: MemberArticleType[] = []
    const zeroday: MemberZeroDayType[] = [
        {
            id: (
                <div>
                    <a href="https://zeroday.hitcon.org/vulnerability/ZD-2026-00921">ZD-2026-00921</a>
                </div>
            ),
            title: "大同大學 門禁系統終端機 弱密碼",
            datetime: "2026.08.14"
        }
    ]
    const presentations: MemberPresentationType[] = [
        {
            title: "Gupacker: Generalized Unpacking framework for Android Malware",
            authors: "Tao Zheng, Qiyu Hou, Xingshu Chen, Hao Ren, Meng Li, Hongwei Li,and Changxiang Shen",
            journal: "IEEE TRANSACTIONS ON INFORMATION FORENSICS AND SECURITY (2025)",
            datetime: "2026.1.22"
        },
        {
            title: "Variability-Aware Fuzzing",
            authors: "Meah Tahmeed Ahmed, Arnab Dev, Shiyi Wei",
            journal: "International Conference on Software Engineering (2026)",
            datetime: "2026.6.26, 2026.7.03"
        },
        {
            title: "FunFuzz: Greybox Fuzzing with Function Significance",
            authors: "Ruixiang Qian, Quanjun Zhang, Chunrong Fang, Lihua Guo, Zhenyu Chen",
            journal: "ACM Transactions on Software Engineering and Methodology (2025)",
            datetime: "2026.8.28"
        },
    ]
    return (
        <Sample
            zhName="劉章佑"
            enName="Liu, Zhang-Yu"
            institutes={["國立臺北科技大學 資訊安全碩士學位學程 碩二"]}
            bio={bio}
            experiences={competitionExperiences}
            certificates={certificates}
            participates={participates}
            intern={internExperiences}
            journals={journals}
            conferences={conferences}
            techConfs={techConfs}
            presentations={presentations}
            zeroday={zeroday}
        ></Sample>
    )
}