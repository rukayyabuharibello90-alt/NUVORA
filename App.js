import React, { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, ScrollView, TextInput,
  StyleSheet, StatusBar, Alert, KeyboardAvoidingView, Platform
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const COLORS = {
  bg: "#080B12", panel: "#111827", panel2: "#172033", line: "#293449",
  text: "#F4F6FA", muted: "#9AA7BA", silver: "#C6CFDA", accent: "#8DA7C7",
  good: "#86C7A2"
};

const COURSES = [
  { code: "NUS 113", name: "Human Anatomy I", detail: "Body structure and organization", lessons: ["Introduction to Anatomy", "Anatomical position and directions", "Cells, tissues and organs"] },
  { code: "NUS 114", name: "Human Physiology I", detail: "How the human body functions", lessons: ["Introduction to Physiology", "Homeostasis", "Cell function"] },
  { code: "NUS 111", name: "Applied Chemistry", detail: "Chemistry for nursing practice", lessons: ["Matter and its properties", "Atoms and molecules", "Acids, bases and salts"] },
  { code: "NUS 112", name: "Applied Physics", detail: "Physics in health and care", lessons: ["Measurements and units", "Matter and energy", "Pressure and fluids"] },
  { code: "GNS 102", name: "Communication in English", detail: "Clear academic and professional communication", lessons: ["Parts of speech", "Sentence structure", "Effective communication"] },
  { code: "NUR 111", name: "Nursing Foundations", detail: "Foundational nursing concepts", lessons: ["Introduction to Nursing", "The nursing profession", "Basic patient care"] }
];

const QUESTIONS = [
  { q: "Anatomy is the study of:", options: ["How the body functions", "The structure of the body", "Diseases only", "Medicines"], answer: 1, why: "Anatomy studies body structures and how they are related." },
  { q: "The maintenance of a relatively stable internal environment is called:", options: ["Metabolism", "Digestion", "Homeostasis", "Growth"], answer: 2, why: "Homeostasis keeps internal conditions within suitable limits." },
  { q: "Which level is the basic structural and functional unit of life?", options: ["Organ", "Cell", "Tissue", "System"], answer: 1, why: "The cell is the basic structural and functional unit of living organisms." }
];

function Pill({ children }) {
  return <View style={styles.pill}><Text style={styles.pillText}>{children}</Text></View>;
}
function SectionTitle({ children, right }) {
  return <View style={styles.sectionRow}><Text style={styles.sectionTitle}>{children}</Text>{right}</View>;
}
function Action({ title, onPress, secondary=false }) {
  return <TouchableOpacity onPress={onPress} style={[styles.action, secondary && styles.actionSecondary]}><Text style={[styles.actionText, secondary && styles.actionTextSecondary]}>{title}</Text></TouchableOpacity>;
}

export default function App() {
  const [tab, setTab] = useState("Home");
  const [course, setCourse] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("nuvora_notes").then(v => { if (v) setNotes(JSON.parse(v)); }).catch(() => {});
    AsyncStorage.getItem("nuvora_light").then(v => { if (v) setLight(v === "true"); }).catch(() => {});
  }, []);

  const theme = useMemo(() => light ? {
    bg: "#F3F5F8", panel: "#FFFFFF", panel2: "#E9EEF5", line: "#D7DFE9",
    text: "#111827", muted: "#5D6B7E", silver: "#344256", accent: "#355B85", good: "#28784D"
  } : COLORS, [light]);

  const saveNotes = async next => {
    setNotes(next);
    try { await AsyncStorage.setItem("nuvora_notes", JSON.stringify(next)); } catch {}
  };
  const addNote = () => {
    if (!noteTitle.trim() || !noteBody.trim()) return Alert.alert("Add a title and note", "Both fields are needed to save your note.");
    const next = [{ id: String(Date.now()), title: noteTitle.trim(), body: noteBody.trim(), date: new Date().toLocaleDateString() }, ...notes];
    saveNotes(next); setNoteTitle(""); setNoteBody(""); Alert.alert("Saved", "Your note is saved on this device.");
  };
  const startQuiz = () => { setQuizIndex(0); setSelected(null); setScore(0); setQuizDone(false); setTab("Quiz"); };
  const answerQuestion = () => {
    if (selected === null) return;
    const correct = selected === QUESTIONS[quizIndex].answer;
    const newScore = score + (correct ? 1 : 0);
    setScore(newScore);
    if (quizIndex === QUESTIONS.length - 1) setQuizDone(true);
    else { setQuizIndex(quizIndex + 1); setSelected(null); }
  };

  const card = (children, extra={}) => <View style={[styles.card, {backgroundColor: theme.panel, borderColor: theme.line}, extra]}>{children}</View>;
  const heading = (title, subtitle) => <View style={{marginBottom: 18}}><Text style={[styles.pageTitle,{color:theme.text}]}>{title}</Text>{subtitle ? <Text style={[styles.subtitle,{color:theme.muted}]}>{subtitle}</Text> : null}</View>;

  const renderHome = () => <>
    {heading("Good day.", "Your learning space, built around you.")}
    {card(<>
      <View style={styles.heroTop}><Pill>NUVORA • STUDENT EDITION</Pill><Text style={[styles.heroMark,{color:theme.silver}]}>N</Text></View>
      <Text style={[styles.heroTitle,{color:theme.text}]}>Learn with clarity.</Text>
      <Text style={[styles.body,{color:theme.muted}]}>Build strong foundations, one lesson at a time.</Text>
      <View style={{height:14}}/><Action title="Explore my courses" onPress={()=>setTab("Learn")}/>
    </>, {backgroundColor: theme.panel2})}
    <SectionTitle>Continue learning</SectionTitle>
    {card(<TouchableOpacity onPress={()=>{setCourse(COURSES[0]);setLesson(COURSES[0].lessons[0]);setTab("Learn");}}>
      <Text style={[styles.smallLabel,{color:theme.muted}]}>NUS 113 · HUMAN ANATOMY I</Text>
      <Text style={[styles.cardTitle,{color:theme.text}]}>Introduction to Anatomy</Text>
      <Text style={[styles.body,{color:theme.muted}]}>Start with the meaning, branches and importance of anatomy.</Text>
      <Text style={[styles.link,{color:theme.accent}]}>Open lesson →</Text>
    </TouchableOpacity>)}
    <SectionTitle right={<TouchableOpacity onPress={()=>setTab("Learn")}><Text style={[styles.link,{color:theme.accent}]}>View all →</Text></TouchableOpacity>}>My courses</SectionTitle>
    <View style={styles.grid}>{COURSES.slice(0,4).map(c=><TouchableOpacity key={c.code} onPress={()=>{setCourse(c);setLesson(null);setTab("Learn");}} style={[styles.courseTile,{backgroundColor:theme.panel,borderColor:theme.line}]}><Text style={[styles.smallLabel,{color:theme.muted}]}>{c.code}</Text><Text style={[styles.tileTitle,{color:theme.text}]}>{c.name}</Text></TouchableOpacity>)}</View>
  </>;

  const renderLearn = () => <>
    {heading(course ? course.name : "My courses", course ? `${course.code} · ${course.detail}` : "Choose a course to explore its learning outline.")}
    {course ? <>
      <Action title="← All courses" secondary onPress={()=>{setCourse(null);setLesson(null);}}/>
      {course.lessons.map((l,i)=>card(<TouchableOpacity key={l} onPress={()=>setLesson(l)}><Text style={[styles.smallLabel,{color:theme.muted}]}>LESSON {i+1}</Text><Text style={[styles.cardTitle,{color:theme.text}]}>{l}</Text><Text style={[styles.link,{color:theme.accent}]}>Open lesson →</Text></TouchableOpacity>))}
      {lesson ? card(<><Text style={[styles.smallLabel,{color:theme.muted}]}>LESSON CONTENT</Text><Text style={[styles.cardTitle,{color:theme.text}]}>{lesson}</Text><Text style={[styles.body,{color:theme.text,lineHeight:24}]}>Welcome to {lesson}. This lesson space is ready for the full course notes, explanations, diagrams, examples and practice questions. Study the key terms, write down anything unclear, and review the lesson before attempting a quiz.</Text><Text style={[styles.body,{color:theme.muted,marginTop:10}]}>The full teaching content and AI tutor connection will be added in the next development stage.</Text><Action title="Practise with a quiz" onPress={startQuiz}/></>) : null}
    </> : COURSES.map(c=>card(<TouchableOpacity key={c.code} onPress={()=>{setCourse(c);setLesson(null);}}><Text style={[styles.smallLabel,{color:theme.muted}]}>{c.code}</Text><Text style={[styles.cardTitle,{color:theme.text}]}>{c.name}</Text><Text style={[styles.body,{color:theme.muted}]}>{c.detail}</Text><Text style={[styles.link,{color:theme.accent}]}>View lessons →</Text></TouchableOpacity>))}
  </>;

  const renderNotes = () => <>
    {heading("My notes", "Create and keep study notes on this device.")}
    {card(<><Text style={[styles.cardTitle,{color:theme.text}]}>New note</Text><TextInput placeholder="Note title" placeholderTextColor={theme.muted} value={noteTitle} onChangeText={setNoteTitle} style={[styles.input,{color:theme.text,borderColor:theme.line}]}/><TextInput placeholder="Write your study notes here..." placeholderTextColor={theme.muted} value={noteBody} onChangeText={setNoteBody} multiline textAlignVertical="top" style={[styles.input,styles.noteInput,{color:theme.text,borderColor:theme.line}]}/><Action title="Save note" onPress={addNote}/></>)}
    <SectionTitle>Saved notes ({notes.length})</SectionTitle>
    {notes.length===0 ? <Text style={[styles.body,{color:theme.muted}]}>Your saved notes will appear here.</Text> : notes.map(n=>card(<><View style={{flexDirection:"row",justifyContent:"space-between"}}><Text style={[styles.cardTitle,{color:theme.text,flex:1}]}>{n.title}</Text><TouchableOpacity onPress={()=>Alert.alert("Delete note?",n.title,[{text:"Cancel",style:"cancel"},{text:"Delete",style:"destructive",onPress:()=>saveNotes(notes.filter(x=>x.id!==n.id))}])}><Text style={{color:"#D98C8C"}}>Delete</Text></TouchableOpacity></View><Text style={[styles.smallLabel,{color:theme.muted}]}>{n.date}</Text><Text style={[styles.body,{color:theme.text}]}>{n.body}</Text></>))}
  </>;

  const renderQuiz = () => <>
    {heading("Quick quiz", "Check your understanding with practice questions.")}
    {quizDone ? card(<><Text style={[styles.cardTitle,{color:theme.text}]}>Quiz complete</Text><Text style={[styles.heroTitle,{color:theme.accent}]}>{score} / {QUESTIONS.length}</Text><Text style={[styles.body,{color:theme.muted}]}>You have completed this practice set.</Text><Action title="Try again" onPress={startQuiz}/><Action title="Back to learning" secondary onPress={()=>setTab("Learn")}/></>) : card(<>
      <Text style={[styles.smallLabel,{color:theme.muted}]}>QUESTION {quizIndex+1} OF {QUESTIONS.length}</Text>
      <Text style={[styles.cardTitle,{color:theme.text}]}>{QUESTIONS[quizIndex].q}</Text>
      {QUESTIONS[quizIndex].options.map((o,i)=><TouchableOpacity key={o} onPress={()=>setSelected(i)} style={[styles.option,{borderColor:selected===i?theme.accent:theme.line,backgroundColor:selected===i?theme.panel2:"transparent"}]}><Text style={{color:theme.text}}>{String.fromCharCode(65+i)}. {o}</Text></TouchableOpacity>)}
      <Action title={quizIndex===QUESTIONS.length-1?"Finish quiz":"Next question"} onPress={answerQuestion}/>
    </>)}
  </>;

  const renderSettings = () => <>
    {heading("Settings", "Make NUVORA comfortable for your study routine.")}
    {card(<><Text style={[styles.cardTitle,{color:theme.text}]}>Appearance</Text><Text style={[styles.body,{color:theme.muted}]}>Choose the display that feels right.</Text><Action title={light?"Switch to dark mode":"Switch to light mode"} onPress={()=>{const v=!light;setLight(v);AsyncStorage.setItem("nuvora_light",String(v)).catch(()=>{});}}/></>)}
    {card(<><Text style={[styles.cardTitle,{color:theme.text}]}>About NUVORA</Text><Text style={[styles.body,{color:theme.muted}]}>A learning companion for nursing and medical students. This is the first Android starter build. Online AI tutoring, cloud accounts, video lessons and full offline course packs require additional setup.</Text><Text style={[styles.smallLabel,{color:theme.muted,marginTop:12}]}>VERSION 0.1.0 · ANDROID FOUNDATION</Text></>)}
  </>;

  const content = tab==="Home"?renderHome():tab==="Learn"?renderLearn():tab==="Notes"?renderNotes():tab==="Quiz"?renderQuiz():renderSettings();
  return <SafeAreaView style={[styles.safe,{backgroundColor:theme.bg}]}>
    <StatusBar barStyle={light?"dark-content":"light-content"} backgroundColor={theme.bg}/>
    <View style={styles.topbar}><View><Text style={[styles.brand,{color:theme.text}]}>NUVORA</Text><Text style={[styles.brandSub,{color:theme.muted}]}>LEARN • UNDERSTAND • GROW</Text></View><View style={[styles.avatar,{borderColor:theme.line}]}><Text style={{color:theme.silver,fontWeight:"700"}}>N</Text></View></View>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{content}</ScrollView>
    <View style={[styles.nav,{backgroundColor:theme.panel,borderColor:theme.line}]}>
      {[["Home","⌂"],["Learn","▤"],["Notes","✎"],["Quiz","✓"],["Settings","⚙"]].map(([name,ico])=><TouchableOpacity key={name} onPress={()=>{setTab(name);if(name!=="Learn") {setCourse(null);setLesson(null);}}} style={styles.navItem}><Text style={{fontSize:18,color:tab===name?theme.accent:theme.muted}}>{ico}</Text><Text style={{fontSize:10,color:tab===name?theme.text:theme.muted,marginTop:3}}>{name}</Text></TouchableOpacity>)}
    </View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1}, topbar:{height:66,paddingHorizontal:20,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:StyleSheet.hairlineWidth,borderBottomColor:COLORS.line},
  brand:{fontSize:20,fontWeight:"800",letterSpacing:3},brandSub:{fontSize:8,letterSpacing:1.8,marginTop:3},avatar:{width:34,height:34,borderWidth:1,borderRadius:17,alignItems:"center",justifyContent:"center"},
  content:{padding:20,paddingBottom:28},pageTitle:{fontSize:28,fontWeight:"700",letterSpacing:-.6},subtitle:{fontSize:13,marginTop:6,lineHeight:19},
  card:{borderWidth:1,borderRadius:16,padding:16,marginBottom:12},heroTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},pill:{borderWidth:1,borderColor:COLORS.line,borderRadius:20,paddingHorizontal:10,paddingVertical:5},pillText:{color:COLORS.silver,fontSize:9,letterSpacing:1},heroMark:{fontSize:28,fontWeight:"800"},heroTitle:{fontSize:25,fontWeight:"700",marginTop:16},body:{fontSize:13,lineHeight:20,marginTop:7},action:{backgroundColor:"#344D6B",padding:13,borderRadius:11,alignItems:"center",marginTop:12},actionSecondary:{backgroundColor:"transparent",borderWidth:1,borderColor:COLORS.line},actionText:{color:"#FFFFFF",fontWeight:"700",fontSize:13},actionTextSecondary:{color:COLORS.silver},
  sectionRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:20,marginBottom:10},sectionTitle:{fontSize:16,fontWeight:"700",color:COLORS.silver},smallLabel:{fontSize:9,letterSpacing:1.2,fontWeight:"700"},cardTitle:{fontSize:17,fontWeight:"700",marginTop:6},link:{fontSize:12,fontWeight:"700",marginTop:12},grid:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},courseTile:{width:"48%",borderWidth:1,borderRadius:14,padding:13,marginBottom:10,minHeight:100},tileTitle:{fontSize:14,fontWeight:"700",marginTop:9},input:{borderWidth:1,borderRadius:10,padding:12,marginTop:12,fontSize:14},noteInput:{height:130},option:{borderWidth:1,borderRadius:10,padding:13,marginTop:9},nav:{height:66,borderTopWidth:1,flexDirection:"row",justifyContent:"space-around",alignItems:"center"},navItem:{alignItems:"center",justifyContent:"center",flex:1}
});
