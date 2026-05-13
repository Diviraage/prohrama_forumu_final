import { useState } from "react";
import {
  PROFILES,
  STAGES,
  ACTIVITIES,
  DETAIL_ACTIVITY_IDS,
  UNIVERSITIES,
  TREE_NODES,
  JOURNEY_STEPS,
  METRICS,
  SCHEDULE_BLOCKS,
  OPENING_EVENT,
  LUNCH_EVENT,
  REFLECTION_EVENT,
  FLOOR_ROOMS,
  type Stage,
  type Activity,
  type Speaker,
  type Org,
  type FloorRoom,
} from "@/data/forumData";

/* ─── Shared atoms ─── */

function ProfileDot({ color }: { color: string }) {
  return <div className="w-2.5 h-2.5 rounded-full border border-white/40 flex-shrink-0" style={{ backgroundColor: color }} />;
}

function CabinetChip({ cabinet, color }: { cabinet: string; color: string }) {
  return (
    <span
      className="text-xs font-black px-1.5 py-0.5 rounded-md flex-shrink-0"
      style={{ background: color + "20", color, border: `1px solid ${color}50` }}
    >
      {/^\d/.test(cabinet) ? `каб. ${cabinet}` : cabinet}
    </span>
  );
}

function SpeakerBadge({ speaker }: { speaker: Speaker }) {
  return (
    <div
      className="inline-flex flex-col px-3 py-2 rounded-xl text-xs gap-0.5 w-full sm:w-auto"
      style={{ background: "linear-gradient(135deg,#EDE9FE,#F0FDFF)", border: "1.5px solid #C4B5FD" }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-black leading-snug" style={{ color: "#6B21A8" }}>{speaker.name}</span>
        {speaker.cabinet && <CabinetChip cabinet={speaker.cabinet} color="#6B21A8" />}
      </div>
      <span className="font-medium leading-snug" style={{ color: "#7C3AED99" }}>{speaker.role}</span>
      {speaker.topic && <span className="font-semibold italic leading-snug" style={{ color: "#C2410C" }}>{speaker.topic}</span>}
    </div>
  );
}

function OrgBadge({ org }: { org: Org }) {
  return (
    <div
      className="inline-flex flex-col px-3 py-2 rounded-xl text-xs gap-0.5 w-full sm:w-auto"
      style={{ background: "linear-gradient(135deg,#FFF7ED,#FFFBF0)", border: "1.5px solid #FED7AA" }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-black leading-snug" style={{ color: "#C2410C" }}>{org.name}</span>
        {org.cabinet && <CabinetChip cabinet={org.cabinet} color="#C2410C" />}
      </div>
      {org.role && <span className="font-medium leading-snug" style={{ color: "#92400E80" }}>{org.role}</span>}
      {org.topic && <span className="font-semibold italic leading-snug" style={{ color: "#7C3AED" }}>{org.topic}</span>}
    </div>
  );
}

/* ─── Detail card ─── */

function DetailCard({ activity }: { activity: Activity }) {
  const isLab = activity.id === "lab";
  const speakerLabel = isLab ? "ЕКСПЕРТИ" : "СПІКЕРИ";
  const orgLabel = isLab ? "ОРГАНІЗАЦІЇ та БІЗНЕСИ" : "ОРГАНІЗАЦІЇ";

  return (
    <div
      className="bg-white rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
      style={{
        border: "2px solid transparent",
        backgroundImage: "linear-gradient(white,white),linear-gradient(135deg,#06B6D4,#7C3AED)",
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box,border-box",
      }}
      data-testid={`card-detail-${activity.id}`}
    >
      <div>
        <p className="text-xl sm:text-2xl font-black mb-0.5" style={{ color: "#F4A623" }}>
          {activity.time}
          {activity.timeEnd && <span className="text-sm sm:text-base font-semibold text-gray-400 ml-1">– {activity.timeEnd}</span>}
        </p>
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-lg">{activity.emoji}</span>
          {activity.isParentTrack && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#DBEAFE", color: "#1D4ED8" }}>
              👨‍👩‍👧 Батьки
            </span>
          )}
        </div>
        <h3 className="text-sm sm:text-base font-black leading-tight" style={{ color: "#6B21A8" }}>{activity.title}</h3>
        <p className="text-xs font-medium mt-0.5" style={{ color: "#06B6D4" }}>📍 {activity.location}</p>
      </div>

      <p className="text-gray-600 text-xs leading-relaxed">{activity.description}</p>

      {activity.speakers && activity.speakers.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: "#6B21A8" }}>{speakerLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2">
            {activity.speakers.map((s, i) => <SpeakerBadge key={i} speaker={s} />)}
          </div>
        </div>
      )}

      {activity.orgs && activity.orgs.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: "#C2410C" }}>{orgLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2">
            {activity.orgs.map((o, i) => <OrgBadge key={i} org={o} />)}
          </div>
        </div>
      )}

      {activity.bullets.length > 0 && (
        <ul className="space-y-1">
          {activity.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
              <span className="mt-0.5 text-purple-400 flex-shrink-0">▸</span>{b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── Inline expanded detail ─── */

function InlineDetail({ activityId }: { activityId: string }) {
  const activity = ACTIVITIES.find((a) => a.id === activityId);
  if (!activity) return null;
  const isLab = activity.id === "lab";
  const speakerLabel = isLab ? "ЕКСПЕРТИ" : "СПІКЕРИ";
  const orgLabel = isLab ? "ОРГАНІЗАЦІЇ та БІЗНЕСИ" : "ОРГАНІЗАЦІЇ";

  return (
    <div className="mx-3 sm:mx-4 mb-3 rounded-xl p-3 sm:p-4 flex flex-col gap-2.5" style={{ background: "#F8F4FF", border: "1.5px solid #C4B5FD" }}>
      <p className="text-xs text-gray-600 leading-relaxed">{activity.description}</p>

      {activity.speakers && activity.speakers.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: "#6B21A8" }}>{speakerLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-1.5">
            {activity.speakers.map((s, i) => <SpeakerBadge key={i} speaker={s} />)}
          </div>
        </div>
      )}

      {activity.orgs && activity.orgs.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-black tracking-widest" style={{ color: "#C2410C" }}>{orgLabel}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-1.5">
            {activity.orgs.map((o, i) => <OrgBadge key={i} org={o} />)}
          </div>
        </div>
      )}

      {activity.bullets.length > 0 && (
        <ul className="space-y-0.5">
          {activity.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs text-gray-700">
              <span className="mt-0.5 text-purple-400 flex-shrink-0">▸</span>{b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── Floor room card ─── */

function RoomCard({ room }: { room: FloorRoom }) {
  return (
    <div
      className="rounded-xl p-3 flex flex-col gap-1.5"
      style={{ background: room.color + "14", border: `1.5px solid ${room.color}50` }}
    >
      <div className="flex items-start justify-between gap-1.5">
        <span
          className="text-xs font-black px-2 py-0.5 rounded-lg text-white flex-shrink-0 leading-tight"
          style={{ backgroundColor: room.color }}
        >
          {room.cabinet}
        </span>
        <span className="text-xs text-gray-400 text-right leading-tight">{room.time}</span>
      </div>
      <p className="text-xs font-semibold text-gray-800 leading-snug">{room.label}</p>
      {room.participants.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {room.participants.map((p, i) => (
            <span
              key={i}
              className="text-xs px-1.5 py-0.5 rounded-full font-medium leading-tight"
              style={{ background: room.color + "25", color: room.color, border: `1px solid ${room.color}40` }}
            >
              {p}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── University card ─── */

function UniversityCard({ uni }: { uni: (typeof UNIVERSITIES)[0] }) {
  const UNI_LOGOS: Record<string, string> = { kai: "/logos/kai.avif", knu: "/logos/knu.png", kse: "/logos/kse.png", auk: "/logos/epam.png", nam: "/logos/nam.webp", nubip: "/logos/nubip.png" };
  const logo = UNI_LOGOS[uni.id];
  return (
    <div className="rounded-2xl overflow-hidden flex flex-col" style={{ backgroundColor: uni.color }} data-testid={`card-uni-${uni.id}`}>
      {logo && (
        <div className="w-full h-14 flex items-center justify-center bg-white/90 p-2">
          <img src={logo} alt={uni.short} className="max-h-10 max-w-full object-contain" />
        </div>
      )}
      <div className="p-3 flex flex-col flex-1">
        <div className="font-black text-lg text-white mb-0.5">{uni.short}</div>
        <div className="text-white/70 text-xs leading-relaxed flex-1">{uni.full}</div>
        <div className="mt-2 flex items-center justify-between">
          <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: uni.profileDot }} />
          <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "white", border: "1px solid rgba(255,255,255,0.3)" }}>
            {uni.badge}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Standalone event row ─── */

function StandaloneEventRow({ event, accentColor }: { event: { time: string; title: string; location: string; emoji: string }; accentColor: string }) {
  return (
    <div className="rounded-2xl px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3 sm:gap-4" style={{ background: `linear-gradient(135deg,${accentColor}12,${accentColor}06)`, border: `2px solid ${accentColor}35` }}>
      <span className="text-xl sm:text-2xl flex-shrink-0">{event.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black leading-tight" style={{ color: accentColor }}>{event.title}</p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1 text-xs text-gray-500 font-medium">
          <span>⏱ {event.time}</span>
          <span>📍 {event.location}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Main page ─── */

export default function Home() {
  const [activeFloor, setActiveFloor] = useState<1 | 2>(1);
  const [activeStage, setActiveStage] = useState<Stage>("all");
  const [expandedTracks, setExpandedTracks] = useState<Set<string>>(new Set());

  function toggleTrack(activityId: string) {
    setExpandedTracks((prev) => {
      const next = new Set(prev);
      if (next.has(activityId)) next.delete(activityId);
      else next.add(activityId);
      return next;
    });
  }

  const detailActivities = ACTIVITIES.filter((a) => DETAIL_ACTIVITY_IDS.includes(a.id));
  const filteredDetailActivities = activeStage === "all" ? detailActivities : detailActivities.filter((a) => a.stage === activeStage);

  return (
    <div className="min-h-screen py-4 sm:py-8 px-3 sm:px-4" style={{ background: "linear-gradient(135deg,#6B21A8 0%,#7C3AED 50%,#5B21B6 100%)" }}>
      <div className="max-w-5xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-4 sm:p-8 space-y-8 sm:space-y-10">

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                <img src="/forum-logo.png" alt="FUTURE is NOW" className="h-10 sm:h-16 object-contain" />
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight" style={{ color: "#6B21A8" }} data-testid="text-title">FUTURE is NOW</h1>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm mb-1">Програма та картосхема форуму</p>
              <p className="text-xs sm:text-sm font-bold tracking-wide" style={{ color: "#06B6D4" }} data-testid="text-event-info">
                16 ТРАВНЯ · 10:00–16:00 · ЛІКО-ШКОЛА · 100+ УЧАСНИКІВ
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="no-print self-start flex-shrink-0 flex items-center gap-2 font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-3 rounded-xl text-white transition-transform hover:scale-105 active:scale-95 shadow-lg"
              style={{ background: "linear-gradient(135deg,#7C3AED,#6B21A8)" }}
            >
              🖨️ Зберегти як PDF
            </button>
          </div>

          {/* ── ПРОГРАМА ДНЯ ── */}
          <section>
            <h2 className="text-lg sm:text-xl font-black mb-4 sm:mb-5 flex items-center gap-2" style={{ color: "#6B21A8" }}>⏰ Програма дня</h2>
            <div className="space-y-2.5 sm:space-y-3">

              <StandaloneEventRow event={OPENING_EVENT} accentColor="#7C3AED" />

              {SCHEDULE_BLOCKS.map((block) => (
                <div key={block.stage}>
                  {block.preNote && (
                    <div className="mb-2 mx-0.5 px-3 sm:px-4 py-2.5 rounded-xl flex items-center gap-2 sm:gap-3" style={{ background: "#F0FDFF", border: "1.5px solid #A5F3FC" }}>
                      <span className="text-base flex-shrink-0">🎯</span>
                      <p className="text-xs sm:text-sm font-semibold" style={{ color: "#0E7490" }}>{block.preNote}</p>
                    </div>
                  )}
                  <div className="rounded-2xl overflow-hidden border" style={{ borderColor: `${block.stageColor}30` }}>
                    {/* Block header */}
                    <div className="px-4 sm:px-5 py-2" style={{ backgroundColor: `${block.stageColor}15` }}>
                      <span className="text-xs font-black tracking-widest" style={{ color: block.stageColor }}>
                        {block.stage === "1" ? "① " : block.stage === "2" ? "② " : "③ "}{block.stageLabel.toUpperCase()}
                      </span>
                    </div>

                    {/* Organizer badge */}
                    {block.organizer && (
                      <div className="px-4 sm:px-5 py-2 border-b flex flex-wrap items-center gap-2" style={{ borderColor: `${block.stageColor}20`, background: `${block.stageColor}08` }}>
                        <span className="text-xs font-black px-3 py-1 rounded-full text-white" style={{ backgroundColor: block.stageColor }}>
                          {block.organizer.name}
                        </span>
                        <span className="text-xs font-semibold text-gray-600">{block.organizer.full}</span>
                        <span className="text-xs text-gray-400">· {block.organizer.location}</span>
                      </div>
                    )}

                    {/* Description */}
                    {block.description && (
                      <div className="px-4 sm:px-5 py-2.5 border-b" style={{ borderColor: `${block.stageColor}15`, background: `${block.stageColor}06` }}>
                        <p className="text-xs text-gray-600 leading-relaxed italic">{block.description}</p>
                      </div>
                    )}

                    {/* Items */}
                    {block.items.map((item, i) => {
                      const isExpanded = item.activityId ? expandedTracks.has(item.activityId) : false;
                      const isClickable = Boolean(item.activityId);
                      return (
                        <div key={i} className="border-b last:border-b-0" style={{ borderColor: `${block.stageColor}15` }}>
                          <div
                            className={`px-4 sm:px-5 py-3 flex items-start gap-3 sm:gap-4 ${isClickable ? "cursor-pointer select-none hover:bg-gray-50 active:bg-gray-100 transition-colors" : ""}`}
                            style={item.isTrack ? { backgroundColor: `${block.stageColor}07` } : undefined}
                            onClick={isClickable ? () => toggleTrack(item.activityId!) : undefined}
                          >
                            <span className="text-base sm:text-lg flex-shrink-0 mt-0.5">{item.emoji}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold mb-0.5" style={{ color: block.stageColor }}>{item.time}</p>
                              <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-snug">{item.title}</p>
                              <p className="text-xs text-gray-400 mt-0.5">📍 {item.location}</p>
                              {item.subItems && item.subItems.length > 0 && (
                                <ul className="mt-1.5 space-y-0.5">
                                  {item.subItems.map((sub, j) => (
                                    <li key={j} className="text-xs text-gray-500 flex items-start gap-1.5">
                                      <span className="flex-shrink-0" style={{ color: block.stageColor }}>▸</span>{sub}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 flex-shrink-0 self-center">
                              {item.isTrack && (
                                <span
                                  className="text-xs font-bold px-1.5 sm:px-2 py-0.5 rounded-full hidden xs:inline sm:inline"
                                  style={{ backgroundColor: `${block.stageColor}18`, color: block.stageColor, border: `1px solid ${block.stageColor}40`, whiteSpace: "nowrap" }}
                                >
                                  Окрема лінійка
                                </span>
                              )}
                              {isClickable && (
                                <span
                                  className="text-sm font-bold transition-transform"
                                  style={{ color: block.stageColor, display: "inline-block", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}
                                >
                                  ▾
                                </span>
                              )}
                            </div>
                          </div>
                          {isExpanded && item.activityId && <InlineDetail activityId={item.activityId} />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              <StandaloneEventRow event={LUNCH_EVENT} accentColor="#48BFD3" />
              <StandaloneEventRow event={REFLECTION_EVENT} accentColor="#B39DDB" />
            </div>
          </section>

          {/* ── ДЕТАЛЬНИЙ РОЗКЛАД ── */}
          <section>
            <h2 className="text-lg sm:text-xl font-black mb-4 sm:mb-5 flex items-center gap-2" style={{ color: "#6B21A8" }}>📅 Детальний розклад</h2>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5 no-print">
              {STAGES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStage(s.id)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all"
                  style={
                    activeStage === s.id
                      ? { background: "linear-gradient(135deg,#06B6D4,#7C3AED)", color: "white" }
                      : { background: "transparent", color: "#6B21A8", border: "2px solid #C4B5FD" }
                  }
                  data-testid={`button-stage-${s.id}`}
                >
                  {s.id === "1" ? "① " : s.id === "2" ? "② " : s.id === "3" ? "③ " : ""}{s.label}
                </button>
              ))}
            </div>

            {filteredDetailActivities.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-8">Немає активностей для цього етапу</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {filteredDetailActivities.map((activity) => <DetailCard key={activity.id} activity={activity} />)}
              </div>
            )}
          </section>

          {/* ── КАРТОСХЕМА ── */}
          <section>
            <h2 className="text-lg sm:text-xl font-black mb-3 sm:mb-4 flex items-center gap-2" style={{ color: "#6B21A8" }}>🗺️ Картосхема ЛІКО-Школи</h2>

            {/* Floor tabs */}
            <div className="flex gap-2 mb-4 sm:mb-5 no-print">
              {([1, 2] as const).map((floor) => (
                <button
                  key={floor}
                  onClick={() => setActiveFloor(floor)}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all"
                  style={
                    activeFloor === floor
                      ? { background: "linear-gradient(135deg,#7C3AED,#6B21A8)", color: "white" }
                      : { background: "transparent", color: "#6B21A8", border: "2px solid #6B21A8" }
                  }
                  data-testid={`button-floor-${floor}`}
                >
                  {floor === 1 ? "1 поверх · каб. 0xx та 1xx" : "2 поверх · каб. 2xx"}
                </button>
              ))}
            </div>

            {activeFloor === 1 && (
              <div className="rounded-2xl p-4 sm:p-5" style={{ background: "linear-gradient(135deg,#F3E8FF 0%,#EDE9FE 100%)" }}>
                <p className="text-center text-xs font-bold tracking-widest italic mb-4" style={{ color: "#06B6D4" }}>
                  1 ПОВЕРХ · АТРІУМ, HUB ТА КАБ. 0xx–1xx
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {FLOOR_ROOMS.filter((r) => r.floor === 1).map((room, i) => <RoomCard key={i} room={room} />)}
                </div>
                <div className="mt-4 pt-4 border-t border-purple-200/60 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600">
                  {PROFILES.map((p) => (
                    <span key={p.id} className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: p.dot }} />{p.title}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeFloor === 2 && (
              <div className="rounded-2xl p-4 sm:p-5" style={{ background: "linear-gradient(135deg,#F0FDF4 0%,#ECFDF5 100%)" }}>
                <p className="text-center text-xs font-bold tracking-widest italic mb-4" style={{ color: "#06B6D4" }}>
                  2 ПОВЕРХ · КАБ. 2xx · УНІВЕРСИТЕТИ ТА ЕКСПЕРТИ
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 mb-6">
                  {FLOOR_ROOMS.filter((r) => r.floor === 2).map((room, i) => <RoomCard key={i} room={room} />)}
                </div>
                <h3 className="text-xs font-black tracking-widest mb-3" style={{ color: "#2D5E3C" }}>УНІВЕРСИТЕТИ ПО ПРОФІЛЯХ</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {UNIVERSITIES.map((uni) => <UniversityCard key={uni.id} uni={uni} />)}
                </div>
              </div>
            )}
          </section>

          {/* ── ПРОФІЛІ ── */}
          <section>
            <div className="text-center mb-4 sm:mb-5">
              <h2 className="text-xl sm:text-2xl font-black mb-1.5 sm:mb-2 flex items-center justify-center gap-2" style={{ color: "#6B21A8" }}>🎯 Профілі від ЛІКО</h2>
              <p className="text-gray-500 text-xs sm:text-sm">Програма форуму крізь навчальні профілі у ЛІКО ШКОЛІ — знайди свій профіль і потрапи до потрібного університету</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {PROFILES.map((profile) => (
                <div key={profile.id} className="rounded-2xl overflow-hidden flex flex-col" style={{ border: `2px solid ${profile.color}25` }} data-testid={`card-profile-${profile.id}`}>
                  <div className="p-4" style={{ backgroundColor: profile.color }}>
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-2xl">{profile.emoji}</span>
                      <span className="text-4xl font-black text-white/20 leading-none">{profile.number}</span>
                    </div>
                    <h3 className="font-black text-white text-xs leading-tight">{profile.title}</h3>
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-3" style={{ backgroundColor: profile.bgColor }}>
                    <p className="text-gray-600 text-xs leading-relaxed">{profile.description}</p>
                    <div>
                      <p className="text-xs font-black tracking-widest mb-1.5" style={{ color: profile.color }}>АКТИВНОСТІ</p>
                      <ul className="space-y-0.5">
                        {profile.activities.map((a, i) => (
                          <li key={i} className="text-xs text-gray-700 flex items-start gap-1">
                            <span style={{ color: profile.color }}>▸</span>{a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {profile.universities.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {profile.universities.map((u, i) => (
                          <span key={i} className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${profile.color}18`, color: profile.color, border: `1px solid ${profile.color}40` }}>
                            {u}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── ДЕРЕВО ПОДІЙ ── */}
          <section>
            <div className="rounded-2xl p-4 sm:p-5" style={{ border: "2px solid #06B6D440", background: "linear-gradient(135deg,#F0FDFF,#F5F0FF)" }}>
              <h2 className="text-xs sm:text-sm font-black mb-3 sm:mb-4 flex items-center gap-2" style={{ color: "#6B21A8" }}>🌿 СТРУКТУРА ДЕРЕВА ПОДІЙ:</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
                {TREE_NODES.map((node, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">{node.emoji}</span>
                    <div>
                      <p className="font-bold text-xs" style={{ color: "#06B6D4" }}>{node.label}</p>
                      <p className="font-semibold text-xs text-gray-700 mb-0.5">{node.subtitle}</p>
                      <p className="text-xs text-gray-500 leading-snug">{node.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── ПОДОРОЖ ── */}
          <section>
            <div className="rounded-2xl p-4 sm:p-5" style={{ borderLeft: "4px solid #7C3AED", background: "#F5F0FF" }}>
              <h2 className="text-xs sm:text-sm font-black mb-3 flex items-center gap-2" style={{ color: "#6B21A8" }}>👥 Подорож учасника крізь форум</h2>
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                {JOURNEY_STEPS.map((step, i) => (
                  <div key={i} className="flex items-center gap-1 sm:gap-1.5">
                    <div className="flex items-center gap-1 text-sm">
                      <span>{step.emoji}</span>
                      <span className="font-semibold text-gray-700 text-xs">{step.label}</span>
                    </div>
                    {i < JOURNEY_STEPS.length - 1 && <span className="text-purple-300 text-xs font-bold">→</span>}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── МЕТРИКИ ── */}
          <section>
            <h2 className="text-lg sm:text-xl font-black mb-3 sm:mb-4 flex items-center gap-2" style={{ color: "#6B21A8" }}>📊 Ключові метрики форуму</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {METRICS.map((m, i) => (
                <div key={i} className="rounded-2xl p-3 sm:p-4 text-center flex flex-col gap-1" style={{ border: "2px solid #FFD16660", background: "#FFFBEB" }} data-testid={`card-metric-${i}`}>
                  <div className="text-2xl sm:text-3xl font-black" style={{ color: "#F4A623" }}>{m.value}</div>
                  <div className="text-xs font-black tracking-widest" style={{ color: "#6B21A8" }}>{m.unit}</div>
                  <div className="text-xs text-gray-500 leading-tight">{m.desc}</div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
