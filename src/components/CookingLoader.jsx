export default function CookingLoader() {
  return (
    <div className="cook-scene">
      <style>{`
        .cook-scene {
          position: relative;
          margin: 0 auto;
          width: 220px;
          height: 200px;
          overflow: hidden;
        }
        .cook-scene .bubble {
          position: absolute;
          border-radius: 100%;
          box-shadow: 0 0 2px #4d4d4d;
          opacity: 0;
        }
        .cook-scene .bubble:nth-child(1){ margin-top:34px; left:58%; width:14px; height:14px; background:#FFA586; animation: c-bubble 2s cubic-bezier(.53,.16,.39,.96) infinite; }
        .cook-scene .bubble:nth-child(2){ margin-top:40px; left:52%; width:12px; height:12px; background:#ffba9d; animation: c-bubble 2s ease-in-out .35s infinite; }
        .cook-scene .bubble:nth-child(3){ margin-top:26px; left:50%; width:9px; height:9px; background:#fff; animation: c-bubble 1.5s cubic-bezier(.53,.16,.39,.96) .55s infinite; }
        .cook-scene .bubble:nth-child(4){ margin-top:36px; left:56%; width:8px; height:8px; background:#fff; animation: c-bubble 1.8s cubic-bezier(.53,.16,.39,.96) .9s infinite; }
        .cook-scene .bubble:nth-child(5){ margin-top:36px; left:63%; width:7px; height:7px; background:#FFA586; animation: c-bubble 1.6s ease-in-out 1s infinite; }

        .cook-scene .area {
          position: absolute; bottom: 10px; right: 10px;
          width: 50%; height: 50%;
          transform-origin: 15% 60%;
          animation: c-flip 2.1s ease-in-out infinite;
        }
        .cook-scene .sides {
          position: absolute; width: 100%; height: 100%;
          transform-origin: 15% 60%;
          animation: c-switchSide 2.1s ease-in-out infinite;
        }
        .cook-scene .handle {
          position: absolute; bottom: 18%; right: 80%;
          width: 35%; height: 20%;
          border-top: 6px solid #f4f1ee;
          border-left: 6px solid transparent;
          border-radius: 100%;
          transform: rotate(20deg) rotateX(0deg) scale(1.3, .9);
        }
        .cook-scene .pan {
          position: absolute; bottom: 20%; right: 30%;
          width: 50%; height: 8%;
          background: #f4f1ee;
          border-radius: 0 0 1.4em 1.4em;
          transform-origin: -15% 0;
        }
        .cook-scene .pancake {
          position: absolute; top: 24%; width: 100%; height: 100%;
          transform: rotateX(85deg);
          animation: c-jump 2.1s ease-in-out infinite;
        }
        .cook-scene .pastry {
          position: absolute; bottom: 26%; right: 37%;
          width: 40%; height: 45%;
          background: #FFA586;
          box-shadow: 0 0 6px 0 #B51A2B;
          border-radius: 100%;
          transform-origin: -20% 0;
          animation: c-fly 2.1s ease-in-out infinite;
        }

        @keyframes c-jump {
          0%{ top:24%; transform: rotateX(85deg);}
          25%{ top:10%; transform: rotateX(0deg);}
          50%{ top:30%; transform: rotateX(85deg);}
          75%{ transform: rotateX(0deg);}
          100%{ transform: rotateX(85deg);}
        }
        @keyframes c-flip {
          0%{ transform: rotate(0deg);}
          5%{ transform: rotate(-27deg);}
          30%,50%{ transform: rotate(0deg);}
          55%{ transform: rotate(27deg);}
          83.3%{ transform: rotate(0deg);}
          100%{ transform: rotate(0deg);}
        }
        @keyframes c-switchSide {
          0%{ transform: rotateY(0deg);}
          50%{ transform: rotateY(180deg);}
          100%{ transform: rotateY(0deg);}
        }
        @keyframes c-fly {
          0%{ bottom:26%; transform: rotate(0deg);}
          10%{ bottom:40%;}
          50%{ bottom:26%; transform: rotate(-190deg);}
          80%{ bottom:40%;}
          100%{ bottom:26%; transform: rotate(0deg);}
        }
        @keyframes c-bubble {
          0%{ transform: scale(.15,.15); top:80%; opacity:0;}
          50%{ transform: scale(1.1,1.1); opacity:1;}
          100%{ transform: scale(.33,.33); top:60%; opacity:0;}
        }
      `}</style>

      <div className="bubble" />
      <div className="bubble" />
      <div className="bubble" />
      <div className="bubble" />
      <div className="bubble" />

      <div className="area">
        <div className="sides">
          <div className="handle" />
          <div className="pan" />
        </div>
        <div className="pancake">
          <div className="pastry" />
        </div>
      </div>
    </div>
  )
}
