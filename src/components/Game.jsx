import React, { useEffect, useState, useRef } from 'react'
import Confetti from 'react-confetti'

import t0 from '../assets/taylor_walk_0.png'
import t1 from '../assets/taylor_walk_1.png'
import t2 from '../assets/taylor_walk_2.png'
import tidle from '../assets/taylor_idle.png'
import bf0 from '../assets/bf_walk_0.png'
import bfIdle from '../assets/bf_idle.png'
import ring from '../assets/ring.png'

import walkAudioFile from '../assets/walk.wav'
import proposalAudioFile from '../assets/proposal.wav'
import victoryAudioFile from '../assets/victory.wav'

const STAGES = [
  { id: 0, name: 'Start', label: 'City Edge' },
  { id: 1, name: 'Midway', label: 'Archway' },
  { id: 2, name: 'Garden', label: 'Flower Garden' },
]

export default function Game(){
  const [stage, setStage] = useState(0)
  const [isWalking, setIsWalking] = useState(false)
  const [tFrame, setTFrame] = useState(0)
  const [bfVisible, setBfVisible] = useState(false)
  const [dialog, setDialog] = useState('')
  const [popup, setPopup] = useState(false)
  const [victory, setVictory] = useState(false)
  const [muted, setMuted] = useState(false)
  const proposalAudio = useRef(null)
  const walkAudio = useRef(null)
  const victoryAudio = useRef(null)

  useEffect(()=>{
    walkAudio.current = new Audio(walkAudioFile)
    walkAudio.current.loop = false
    proposalAudio.current = new Audio(proposalAudioFile)
    proposalAudio.current.loop = true
    victoryAudio.current = new Audio(victoryAudioFile)
    victoryAudio.current.loop = false
  },[])

  useEffect(()=>{
    function onKey(e){
      if(e.key === 'Enter'){
        handleEnter()
      }
      if(e.key === 'm' || e.key === 'M'){
        setMuted(v => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [stage, isWalking, popup, victory])

  useEffect(()=>{
    if(muted){
      if(proposalAudio.current) proposalAudio.current.pause()
    }
  }, [muted])

  function handleEnter(){
    if(popup || victory) return
    if(isWalking) return
    if(stage >= STAGES.length - 1){
      // already at garden; trigger proposal if not yet visible
      if(!bfVisible) triggerProposal()
      return
    }
    // start walking animation (brief)
    setIsWalking(true)
    // small walking sound
    try { if(!muted) walkAudio.current && walkAudio.current.play(); }catch(e){}
    let frames = [0,1,2]
    let i = 0
    setTFrame(0)
    const iv = setInterval(()=> {
      setTFrame(frames[i % frames.length])
      i++
    }, 140)
    setTimeout(()=> {
      clearInterval(iv)
      setIsWalking(false)
      setTFrame(0)
      setStage(s => s + 1)
      // if next stage is garden, trigger proposal
      if(stage + 1 === STAGES.length - 1){
        // small delay then spawn BF
        setTimeout(()=> triggerProposal(), 600)
      }
    }, 680)
  }

  function triggerProposal(){
    setBfVisible(true)
    // start proposal audio
    try { if(!muted) proposalAudio.current && proposalAudio.current.play(); }catch(e){}
    // type out dialog letter-by-letter
    const message = "I can't imagine life without you. Will you marry me?"
    setDialog('')
    let i = 0
    const t = setInterval(()=> {
      setDialog(prev => prev + message.charAt(i))
      i++
      if(i >= message.length){
        clearInterval(t)
        // after a short pause show popup
        setTimeout(()=> setPopup(true), 600)
      }
    }, 50)
  }

  function handleYes(){
    // stop proposal audio
    try { proposalAudio.current && proposalAudio.current.pause(); }catch(e){}
    try { if(!muted) victoryAudio.current && victoryAudio.current.play(); }catch(e){}
    setPopup(false)
    setVictory(true)
  }

  function handleReset(){
    setStage(0); setIsWalking(false); setTFrame(0); setBfVisible(false);
    setDialog(''); setPopup(false); setVictory(false);
    try { proposalAudio.current && proposalAudio.current.pause(); }catch(e){}
  }

  const tFrames = [t0, t1, t2]
  const bfImage = bfIdle

  return (
    <div className="game-screen">
      <div className="top-ui">
        <div className="toggle" onClick={()=> setMuted(m => !m)}>{muted ? 'Unmute (M)' : 'Mute (M)'}</div>
        <div className="toggle" onClick={handleReset}>Reset</div>
      </div>

      {/* Stage container */}
      <div className={`stage stage-${stage}`} style={{transform: `translateX(${ -stage * 8 }%)`}}>
        <div className="ground">
          {/* Taylor */}
          <img
            src={ isWalking ? tFrames[tFrame] : tidle }
            className="character pixelated"
            alt="Taylor"
            style={{transform: `translateX(${ stage * 140 }px)`}}
          />

          {/* BF - shown at garden */}
          { bfVisible && (
            <img src={bfImage} alt="BF" className="bf pixelated" style={{opacity: bfVisible ? 1 : 0}} />
          )}
        </div>
      </div>

      {/* Dialog */}
      { dialog && !popup && (
        <div className="dialog">
          <strong>BF:</strong> <span style={{whiteSpace: 'pre-wrap'}}>{dialog}</span>
        </div>
      )}

      {/* Popup question */}
      { popup && (
        <div className="popup">
          <div style={{marginBottom:8}}>
            <img src={ring} alt="ring" style={{width:48, height:48}} />
          </div>
          <div style={{fontSize:12}}>Will you marry me?</div>
          <div className="yes-btn" onClick={handleYes}>YES</div>
        </div>
      )}

      {/* Victory */}
      { victory && (
        <>
          <Confetti numberOfPieces={220} recycle={false} />
          <div className="final-msg">
            Forever Starts Here 💍✨
          </div>
        </>
      )}

      {/* Small hint */}
      {!victory && !popup && (
        <div style={{position:'absolute', left:20, bottom:14, fontSize:11, opacity:0.9}}>
          Press ENTER to walk • M to mute
        </div>
      )}
    </div>
  )
}
