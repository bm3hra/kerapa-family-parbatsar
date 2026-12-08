import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cake, Calendar, Heart, Mail, MapPin, Plus, Send, Sparkles, X } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { EventCategory } from '../types/archive';
import { PageHeader } from '../components/PageHeader';
import { HeritageImage } from '../components/HeritageImage';
import {
  buildCelebrationsList,
  formatCelebrationDate,
  formatCountdownLabel,
  getMonthLabel,
} from '../lib/celebrations';

const EVENT_CATS: Array<{ key: EventCategory | 'all'; labelEn: string; labelHi: string }> = [
  { key: 'all', labelEn: 'All', labelHi: 'सभी' },
  { key: 'upcoming', labelEn: 'Upcoming', labelHi: 'आगामी' },
  { key: 'birthday', labelEn: 'Birthdays', labelHi: 'जन्मदिन' },
  { key: 'anniversary', labelEn: 'Marriage Anniversaries', labelHi: 'विवाह वर्षगाँठ' },
  { key: 'wedding', labelEn: 'Weddings', labelHi: 'विवाह' },
  { key: 'reunion', labelEn: 'Reunions', labelHi: 'पारिवारिक मिलन' },
  { key: 'ceremony', labelEn: 'Ceremonies', labelHi: 'धार्मिक अनुष्ठान' },
  { key: 'condolence', labelEn: 'Remembrance', labelHi: 'श्रद्धांजलि' },
];

export function EventsPage() {
  const {
    language,
    t,
    events,
    members,
    user,
    isAdmin,
    saveEventItem,
    updateMemberCelebrations,
    signInWithGoogle,
  } = useArchive();
  const [catFilter, setCatFilter] = useState<EventCategory | 'all'>('all');
  const [celebrationTab, setCelebrationTab] = useState<'all' | 'birthday' | 'anniversary'>('all');
  const [monthFilter, setMonthFilter] = useState<number>(0); // 0 = all months
  const [showAdd, setShowAdd] = useState(false);
  const [showDatesModal, setShowDatesModal] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [modalBirthDate, setModalBirthDate] = useState('');
  const [modalAnniversary, setModalAnniversary] = useState('');
  const [modalSyncSpouse, setModalSyncSpouse] = useState(true);
  const [savingMemberDates, setSavingMemberDates] = useState(false);
  const [datesModalNotice, setDatesModalNotice] = useState('');

  const [category, setCategory] = useState<EventCategory>('reunion');
  const [title, setTitle] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('Parbatsar, Rajasthan');
  const [description, setDescription] = useState('');
  const [notice, setNotice] = useState('');

  const celebrations = useMemo(() => buildCelebrationsList(members, events), [members, events]);

  const filteredCelebrations = useMemo(() => {
    return celebrations.filter((c) => {
      if (celebrationTab !== 'all' && c.kind !== celebrationTab) return false;
      if (monthFilter > 0 && c.parsed?.month !== monthFilter) return false;
      return true;
    });
  }, [celebrations, celebrationTab, monthFilter]);

  const todayCelebrations = useMemo(
    () => celebrations.filter((c) => c.daysUntil === 0),
    [celebrations],
  );

  const birthdayCount = useMemo(
    () => celebrations.filter((c) => c.kind === 'birthday').length,
    [celebrations],
  );
  const anniversaryCount = useMemo(
    () => celebrations.filter((c) => c.kind === 'anniversary').length,
    [celebrations],
  );

  const openMemberDatesModal = (presetMemberId?: string) => {
    const initialId = presetMemberId || members[0]?.id || '';
    const found = members.find((m) => m.id === initialId);
    setSelectedMemberId(initialId);
    setModalBirthDate(found?.birthDate || '');
    setModalAnniversary(found?.marriageAnniversary || '');
    setModalSyncSpouse(true);
    setDatesModalNotice('');
    setShowDatesModal(true);
  };

  const handleSelectMemberForDates = (memberId: string) => {
    setSelectedMemberId(memberId);
    const found = members.find((m) => m.id === memberId);
    setModalBirthDate(found?.birthDate || '');
    setModalAnniversary(found?.marriageAnniversary || '');
    setDatesModalNotice('');
  };

  const handleSaveMemberDatesModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMemberId) return;
    setSavingMemberDates(true);
    setDatesModalNotice('');
    try {
      await updateMemberCelebrations(selectedMemberId, {
        birthDate: modalBirthDate,
        marriageAnniversary: modalAnniversary,
        syncSpouse: modalSyncSpouse,
      });
      setDatesModalNotice(
        t(
          'Birthday & marriage anniversary saved to member profile!',
          'जन्मदिन एवं विवाह वर्षगाँठ सदस्य प्रोफ़ाइल में सुरक्षित हो गई!',
        ),
      );
    } finally {
      setSavingMemberDates(false);
    }
  };

  const filtered = useMemo(() => {
    return events.filter((ev) => catFilter === 'all' || ev.category === catFilter);
  }, [events, catFilter]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !eventDate.trim()) return;
    await saveEventItem({
      id: `evt_${Date.now()}`,
      category,
      title: title.trim(),
      titleHi: titleHi.trim() || title.trim(),
      eventDate: eventDate.trim(),
      location: location.trim() || undefined,
      description: description.trim() || undefined,
      visibility: 'public',
      status: isAdmin ? 'approved' : 'pending',
      isDemoData: false,
    });
    setNotice(
      isAdmin
        ? t('Event published.', 'कार्यक्रम प्रकाशित किया गया।')
        : t('Event submitted for Admin approval.', 'कार्यक्रम एडमिन स्वीकृति के लिए भेजा गया।'),
    );
    setTitle('');
    setTitleHi('');
    setDescription('');
  };

  return (
    <div>
      <PageHeader
        kickerEn="Announcements · Birthdays & Anniversaries"
        kickerHi="पारिवारिक समाचार · जन्मदिन एवं विवाह वर्षगाँठ"
        titleEn="Family Events, Birthdays & Marriage Anniversaries"
        titleHi="पारिवारिक कार्यक्रम, जन्मदिन एवं विवाह वर्षगाँठ"
        subtitleEn="Celebrate family birthdays, marriage anniversaries, weddings, reunions, religious ceremonies, and remembrance notices across all Kerapa branches."
        subtitleHi="केरापा परिवार के सभी सदस्यों के जन्मदिन, विवाह वर्षगाँठ, शुभ विवाह, पारिवारिक मिलन और धार्मिक अनुष्ठानों का संग्रह।"
        isDemo={events.some((e) => e.isDemoData)}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => openMemberDatesModal()}
                className="btn-royal-gold btn-royal-sm"
              >
                <Cake className="w-4 h-4" />
                <span>{t('Add Birthday / Anniversary', 'जन्मदिन / वर्षगाँठ जोड़ें')}</span>
              </button>
            )}
            {user ? (
              <button
                type="button"
                onClick={() => setShowAdd(true)}
                className="btn-royal btn-royal-sm"
              >
                <Plus className="w-4 h-4" />
                <span>{t('Post Announcement', 'सूचना जोड़ें')}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="btn-royal btn-royal-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>{t('Sign In to Post Event', 'सूचना हेतु लॉगिन करें')}</span>
              </button>
            )}
          </div>
        }
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Birthdays & Marriage Anniversaries Section */}
        <section id="celebrations" className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DDD5EE] pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#8A6D00] font-semibold">
                {t('Family Milestones Calendar', 'पारिवारिक शुभ अवसर पंचांग')}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1030] mt-1">
                {t('Birthdays & Marriage Anniversaries', 'जन्मदिन एवं विवाह वर्षगाँठ')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['all', t(`All (${celebrations.length})`, `सभी (${celebrations.length})`)],
                  ['birthday', t(`Birthdays (${birthdayCount})`, `जन्मदिन (${birthdayCount})`)],
                  ['anniversary', t(`Anniversaries (${anniversaryCount})`, `विवाह वर्षगाँठ (${anniversaryCount})`)],
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setCelebrationTab(tabKey)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                    celebrationTab === tabKey
                      ? 'bg-[#240E4E] text-[#FFE956] border-[#240E4E] shadow-xs'
                      : 'bg-white text-[#52466B] border-[#DDD5EE] hover:border-[#240E4E] hover:bg-[#FFF9D6] hover:text-[#240E4E]'
                  }`}
                >
                  {label}
                </button>
              ))}

              <select
                value={monthFilter}
                onChange={(e) => setMonthFilter(Number(e.target.value))}
                aria-label={t('Filter by month', 'महीने के अनुसार चुनें')}
                className="min-h-[38px] px-3 py-1.5 text-xs font-medium bg-white border border-[#CFC3E6] rounded-lg text-[#1A1030]"
              >
                <option value={0}>{t('All Months', 'सभी महीने')}</option>
                {Array.from({ length: 12 }, (_, idx) => idx + 1).map((m) => (
                  <option key={m} value={m}>
                    {getMonthLabel(m, language)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {todayCelebrations.length > 0 && (
            <div
              className="rounded-2xl p-5 sm:p-6 text-white border border-[#FFE956]/60 shadow-md space-y-3"
              style={{
                background: 'linear-gradient(135deg, #160733 0%, #240E4E 60%, #35176E 100%)',
              }}
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FFE956] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>{t("Today's Family Celebrations", 'आज के पारिवारिक शुभ अवसर')}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {todayCelebrations.map((c) => (
                  <div
                    key={c.id}
                    className="bg-white/10 border border-[#FFE956]/40 rounded-xl p-4 flex items-center gap-3.5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#FFE956] text-[#240E4E] flex items-center justify-center shrink-0">
                      {c.kind === 'birthday' ? <Cake className="w-5 h-5" /> : <Heart className="w-5 h-5" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFE956] font-semibold">
                        {c.kind === 'birthday'
                          ? t('Happy Birthday', 'जन्मदिन की हार्दिक शुभकामनाएँ')
                          : t('Happy Marriage Anniversary', 'विवाह वर्षगाँठ की हार्दिक शुभकामनाएँ')}
                      </p>
                      <p className="font-serif text-lg font-semibold text-white truncate">
                        {t(c.titleEn, c.titleHi)}
                      </p>
                      <p className="text-xs text-[#E8E0F7] truncate">{t(c.subtitleEn, c.subtitleHi)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredCelebrations.length === 0 ? (
            <div className="bg-white border border-[#DDD5EE] rounded-xl p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#EFEBF8] text-[#240E4E] mx-auto flex items-center justify-center">
                <Cake className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                {t(
                  'No birthdays or marriage anniversaries recorded for this filter yet',
                  'इस चयन के लिए अभी कोई जन्मदिन या विवाह वर्षगाँठ दर्ज नहीं है',
                )}
              </h3>
              <p className="text-sm text-[#52466B] max-w-xl mx-auto">
                {t(
                  'Add birthdays and marriage anniversaries to any family member profile or post a birthday/anniversary event so the whole family can celebrate together.',
                  'किसी भी परिवार सदस्य के प्रोफ़ाइल में जन्मदिन और विवाह वर्षगाँठ की तिथि जोड़ें ताकि पूरा परिवार एक साथ शुभकामनाएँ दे सके।',
                )}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2.5">
                {isAdmin ? (
                  <button
                    type="button"
                    onClick={() => openMemberDatesModal()}
                    className="btn-royal btn-royal-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('Add Member Birthday / Anniversary', 'सदस्य का जन्मदिन / वर्षगाँठ जोड़ें')}</span>
                  </button>
                ) : user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('birthday');
                      setShowAdd(true);
                    }}
                    className="btn-royal btn-royal-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('Submit Birthday / Anniversary', 'जन्मदिन / वर्षगाँठ भेजें')}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    className="btn-royal btn-royal-sm"
                  >
                    <span>{t('Sign In to Add Dates', 'तिथियाँ जोड़ने हेतु लॉगिन करें')}</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCelebrations.map((c) => {
                const isBirthday = c.kind === 'birthday';
                const cardBody = (
                  <div className="h-full bg-white border border-[#DDD5EE] hover:border-[#240E4E] rounded-xl p-5 flex flex-col justify-between gap-4 transition-all">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-xl overflow-hidden shrink-0 flex items-center justify-center border ${
                          isBirthday
                            ? 'bg-[#EFEBF8] border-[#CFC3E6] text-[#240E4E]'
                            : 'bg-[#FFF9D6] border-[#D4B516] text-[#8A6D00]'
                        }`}
                      >
                        {c.photoUrl ? (
                          <HeritageImage
                            src={c.photoUrl}
                            alt={t(c.titleEn, c.titleHi)}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : isBirthday ? (
                          <Cake className="w-5 h-5" />
                        ) : (
                          <Heart className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] ${
                              isBirthday ? 'text-[#240E4E]' : 'text-[#8A6D00]'
                            }`}
                          >
                            {isBirthday ? <Cake className="w-3 h-3" /> : <Heart className="w-3 h-3" />}
                            <span>{isBirthday ? t('Birthday', 'जन्मदिन') : t('Marriage Anniversary', 'विवाह वर्षगाँठ')}</span>
                          </span>
                          {c.daysUntil !== null && (
                            <span
                              className={`px-2 py-0.5 rounded font-semibold tabular-nums ${
                                c.daysUntil === 0
                                  ? 'bg-[#FFE956] text-[#240E4E]'
                                  : c.daysUntil <= 14
                                  ? 'bg-[#240E4E] text-[#FFE956]'
                                  : 'bg-[#EFEBF8] text-[#52466B]'
                              }`}
                            >
                              {formatCountdownLabel(c.daysUntil, language)}
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-[#1A1030] leading-snug">
                          {t(c.titleEn, c.titleHi)}
                        </h3>
                        <p className="text-xs text-[#52466B] truncate">{t(c.subtitleEn, c.subtitleHi)}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#DDD5EE]/70 flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#240E4E] tabular-nums">
                        {formatCelebrationDate(c.dateRaw, language)}
                      </span>
                      {c.memberId && (
                        <span className="inline-flex items-center gap-1 text-[#8A6D00] font-medium">
                          <span>{t('Profile', 'प्रोफ़ाइल')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                );

                return c.memberId ? (
                  <Link key={c.id} to={`/members/${c.memberId}`} className="block group">
                    {cardBody}
                  </Link>
                ) : (
                  <div key={c.id}>{cardBody}</div>
                );
              })}
            </div>
          )}
        </section>

        {/* Events & Announcements Section */}
        <section className="space-y-6 pt-4 border-t border-[#DDD5EE]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#240E4E] font-semibold">
              {t('Community Bulletin', 'पारिवारिक सूचनाएँ')}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1030] mt-1">
              {t('All Events & Announcements', 'सभी पारिवारिक कार्यक्रम एवं सूचनाएँ')}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {EVENT_CATS.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCatFilter(c.key)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-150 cursor-pointer ${
                  catFilter === c.key
                    ? 'bg-[#240E4E] text-[#FFE956] border-[#240E4E] shadow-xs'
                    : 'bg-white text-[#52466B] border-[#DDD5EE] hover:border-[#240E4E] hover:bg-[#FFF9D6] hover:text-[#240E4E]'
                }`}
              >
                {t(c.labelEn, c.labelHi)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((ev) => (
            <article
              key={ev.id}
              className="bg-white border border-[#DDD5EE] rounded-xl p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#52466B]">
                <span className="font-semibold text-[#240E4E] uppercase tracking-[0.12em]">
                  {ev.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-medium text-[#1A1030]">{ev.eventDate}</span>
                {ev.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#8A6D00]" />
                      {ev.location}
                    </span>
                  </>
                )}
                {ev.isDemoData && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#854D0E]">{t('DEMO DATA', 'नमूना डेटा')}</span>
                  </>
                )}
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t(ev.title, ev.titleHi)}
              </h2>
              {(ev.description || ev.descriptionHi) && (
                <p className="text-sm text-[#52466B] leading-relaxed">
                  {t(ev.description || '', ev.descriptionHi || '')}
                </p>
              )}
            </article>
            ))}
          </div>
        </section>
      </div>

      {/* Admin Quick Add / Edit Member Birthday & Marriage Anniversary Modal */}
      {showDatesModal && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#F7F5FB] border border-[#DDD5EE] rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD5EE] pb-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1030]">
                  {t('Add Birthday & Marriage Anniversary', 'जन्मदिन एवं विवाह वर्षगाँठ जोड़ें')}
                </h2>
                <p className="text-xs text-[#52466B] mt-0.5">
                  {t('Select any family member to save their dates directly.', 'किसी भी सदस्य का चयन कर तिथियाँ सुरक्षित करें।')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowDatesModal(false)}
                className="p-1.5 border border-[#DDD5EE] rounded-lg bg-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {datesModalNotice && (
              <p className="text-sm text-[#1B4332] bg-[#ECFDF5] border border-[#A7F3D0] p-3 rounded-lg">
                {datesModalNotice}
              </p>
            )}

            <form onSubmit={handleSaveMemberDatesModal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#240E4E] mb-1">
                  {t('Family Member *', 'परिवार सदस्य *')}
                </label>
                <select
                  required
                  value={selectedMemberId}
                  onChange={(e) => handleSelectMemberForDates(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {t(`Gen ${m.generation}: ${m.fullName}`, `पीढ़ी ${m.generation}: ${m.fullNameHi || m.fullName}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#240E4E] mb-1">
                    {t('Birthday (Date of Birth)', 'जन्मदिन (जन्म तिथि)')}
                  </label>
                  <input
                    type="date"
                    value={modalBirthDate}
                    onChange={(e) => setModalBirthDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#240E4E] mb-1">
                    {t('Marriage Anniversary', 'विवाह वर्षगाँठ')}
                  </label>
                  <input
                    type="date"
                    value={modalAnniversary}
                    onChange={(e) => setModalAnniversary(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#52466B]">
                <input
                  type="checkbox"
                  checked={modalSyncSpouse}
                  onChange={(e) => setModalSyncSpouse(e.target.checked)}
                />
                <span>
                  {t(
                    'Automatically copy marriage anniversary to linked spouse profile',
                    'जुड़े हुए जीवनसाथी के प्रोफ़ाइल पर भी विवाह वर्षगाँठ स्वतः जोड़ें',
                  )}
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDatesModal(false)}
                  className="btn-royal-secondary btn-royal-sm"
                >
                  {t('Close', 'बंद करें')}
                </button>
                <button
                  type="submit"
                  disabled={savingMemberDates}
                  className="btn-royal btn-royal-sm"
                >
                  {savingMemberDates
                    ? t('Saving...', 'सुरक्षित हो रहा है...')
                    : t('Save Dates', 'तिथियाँ सुरक्षित करें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#F7F5FB] border border-[#DDD5EE] rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD5EE] pb-3">
              <h2 className="font-serif text-2xl font-bold">{t('Post Family Event', 'पारिवारिक सूचना जोड़ें')}</h2>
              <button type="button" onClick={() => setShowAdd(false)} className="p-1.5 border rounded-lg bg-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            {notice && <p className="text-sm text-[#1B4332] bg-[#ECFDF5] p-3 rounded-lg">{notice}</p>}
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventCategory)}
                  className="px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                >
                  {EVENT_CATS.filter((c) => c.key !== 'all').map((c) => (
                    <option key={c.key} value={c.key}>
                      {t(c.labelEn, c.labelHi)}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                />
              </div>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('Title (English) *', 'शीर्षक (अंग्रेज़ी) *')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <input
                value={titleHi}
                onChange={(e) => setTitleHi(e.target.value)}
                placeholder={t('Title (Hindi)', 'शीर्षक (हिन्दी)')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t('City / Venue', 'स्थान / शहर')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('Details', 'विवरण')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 text-sm text-[#52466B]">
                  {t('Close', 'बंद करें')}
                </button>
                <button type="submit" className="px-4 py-2 bg-[#240E4E] text-[#FFE956] text-sm rounded-lg">
                  {t('Submit', 'भेजें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function TributesPage() {
  const { t, tributes, user, isAdmin, saveTributeItem, signInWithGoogle } = useArchive();
  const [showAdd, setShowAdd] = useState(false);

  const [honoreeName, setHonoreeName] = useState('');
  const [honoreeNameHi, setHonoreeNameHi] = useState('');
  const [yearsLabel, setYearsLabel] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!honoreeName.trim() || !authorName.trim() || !message.trim()) return;
    await saveTributeItem({
      id: `trib_${Date.now()}`,
      honoreeName: honoreeName.trim(),
      honoreeNameHi: honoreeNameHi.trim() || honoreeName.trim(),
      yearsLabel: yearsLabel.trim() || undefined,
      authorName: authorName.trim(),
      relationship: relationship.trim() || undefined,
      message: message.trim(),
      status: isAdmin ? 'approved' : 'pending',
      isDemoData: false,
    });
    setNotice(
      isAdmin
        ? t('Tribute published.', 'श्रद्धांजलि प्रकाशित की गई।')
        : t('Tribute submitted for Admin approval.', 'श्रद्धांजलि एडमिन स्वीकृति के लिए भेजी गई।'),
    );
    setHonoreeName('');
    setMessage('');
  };

  return (
    <div>
      <PageHeader
        kickerEn="Remembrance · Ancestral Gratitude"
        kickerHi="स्मृतियां एवं श्रद्धांजलि"
        titleEn="Memories & Tributes"
        titleHi="पूर्वजों की स्मृतियां एवं श्रद्धांजलि"
        subtitleEn="Honoring the elders and ancestors whose wisdom, sacrifice, and values built the Kerapa heritage."
        subtitleHi="हमारे उन वरिष्ठजनों और पूर्वजों की पावन स्मृतियां, जिनके आदर्शों ने केरापा परिवार को संबल दिया।"
        isDemo={tributes.some((tr) => tr.isDemoData)}
        actions={
          user ? (
            <button
              type="button"
              onClick={() => setShowAdd(true)}
              className="btn-royal btn-royal-sm"
            >
              <Heart className="w-4 h-4" />
              <span>{t('Write a Tribute', 'श्रद्धांजलि लिखें')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="btn-royal btn-royal-sm"
            >
              <Heart className="w-4 h-4" />
              <span>{t('Sign In to Share Memory', 'स्मृति साझा करने हेतु लॉगिन करें')}</span>
            </button>
          )
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        {tributes.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-8 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD5EE] pb-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                  {t(item.honoreeName, item.honoreeNameHi)}
                </h2>
                {item.yearsLabel && (
                  <p className="text-xs text-[#8A6D00] font-medium tabular-nums mt-0.5">
                    {item.yearsLabel}
                  </p>
                )}
              </div>
              {item.isDemoData && (
                <span className="text-xs text-[#854D0E]">{t('DEMO DATA', 'नमूना डेटा')}</span>
              )}
            </div>

            <blockquote className="font-serif italic text-lg md:text-xl text-[#292524] leading-relaxed">
              “{t(item.message, item.messageHi || item.message)}”
            </blockquote>

            <p className="text-xs text-[#52466B]">
              — {item.authorName}
              {item.relationship ? ` · ${item.relationship}` : ''}
            </p>
          </article>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#F7F5FB] border border-[#DDD5EE] rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD5EE] pb-3">
              <h2 className="font-serif text-2xl font-bold">{t('Share Tribute / Memory', 'स्मृति एवं श्रद्धांजलि')}</h2>
              <button type="button" onClick={() => setShowAdd(false)} className="p-1.5 border rounded-lg bg-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            {notice && <p className="text-sm text-[#1B4332] bg-[#ECFDF5] p-3 rounded-lg">{notice}</p>}
            <form onSubmit={handleCreate} className="space-y-3">
              <input
                required
                value={honoreeName}
                onChange={(e) => setHonoreeName(e.target.value)}
                placeholder={t('Honoree Full Name (English) *', 'स्मरण किए जाने वाले वरिष्ठ का नाम *')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <input
                value={honoreeNameHi}
                onChange={(e) => setHonoreeNameHi(e.target.value)}
                placeholder={t('Honoree Name (Hindi)', 'नाम (हिन्दी)')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <input
                value={yearsLabel}
                onChange={(e) => setYearsLabel(e.target.value)}
                placeholder={t('Life Years (e.g. 1924 – 2004)', 'जीवन काल (जैसे 1924 – 2004)')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={t('Your Name *', 'आपका नाम *')}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                />
                <input
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder={t('Relationship', 'संबंध')}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                />
              </div>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('Memory or tribute message *', 'स्मृति या श्रद्धांजलि संदेश *')}
                className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 text-sm text-[#52466B]">
                  {t('Close', 'बंद करें')}
                </button>
                <button type="submit" className="px-4 py-2 bg-[#240E4E] text-[#FFE956] text-sm rounded-lg">
                  {t('Submit Tribute', 'भेजें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactPage() {
  const { t, user, submitContactInquiry, signInWithGoogle } = useArchive();
  const [senderName, setSenderName] = useState(user?.displayName || '');
  const [senderCity, setSenderCity] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !subject.trim() || !message.trim()) return;
    setSending(true);
    try {
      await submitContactInquiry({
        senderName: senderName.trim(),
        senderCity: senderCity.trim() || undefined,
        subject: subject.trim(),
        message: message.trim(),
      });
      setSent(true);
      setSubject('');
      setMessage('');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <PageHeader
        kickerEn="Archive Desk · Inquiries"
        kickerHi="संपर्क एवं योगदान"
        titleEn="Contact & Contribute Records"
        titleHi="संपर्क एवं पारिवारिक अभिलेख योगदान"
        subtitleEn="Reach out to the family archive stewards to verify lineage corrections, confirm gotra details, or contribute historical Parbatsar documents."
        subtitleHi="वंशावली संशोधन, गोत्र सत्यापन या ऐतिहासिक दस्तावेज़ साझा करने हेतु अभिलेख प्रबंधन से संपर्क करें।"
      />

      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#DDD5EE] rounded-xl p-6 space-y-3">
            <MapPin className="w-6 h-6 text-[#240E4E]" strokeWidth={1.6} />
            <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('Family Residence', 'पारिवारिक निवास')}
            </h2>
            <dl className="space-y-2 text-sm text-[#44403C] pt-2 border-t border-[#DDD5EE]">
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                  {t('Address / निवास', 'निवास')}
                </dt>
                <dd className="font-medium text-[#1A1030] mt-0.5">
                  {t('Near Petrol Pump, Ward No. 19', 'पेट्रोल पंप के पास, वार्ड नंबर 19')}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                    {t('Tehsil / तहसील', 'तहसील')}
                  </dt>
                  <dd className="font-medium text-[#1A1030] mt-0.5">
                    {t('Parbatsar', 'परबतसर')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                    {t('District / जिला', 'जिला')}
                  </dt>
                  <dd className="font-medium text-[#1A1030] mt-0.5">
                    {t('Didwana-Kuchaman (Nagaur), Rajasthan', 'डीडवाना-कुचामन (नागौर), राजस्थान')}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="bg-white border border-[#DDD5EE] rounded-xl p-6 space-y-4">
            <Mail className="w-6 h-6 text-[#240E4E]" strokeWidth={1.6} />
            <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('How to Contribute', 'योगदान कैसे करें')}
            </h2>
            <ul className="space-y-3 text-sm text-[#52466B] leading-relaxed">
              <li>
                {t(
                  '1. Share verified names, parent-child links, and branch origins from elder interviews or family bahis.',
                  '1. वरिष्ठजनों या पारिवारिक बही से सत्यापित नाम और रिश्ते भेजें।',
                )}
              </li>
              <li>
                {t(
                  '2. Request privacy updates or consent removal for any photograph or profile.',
                  '2. किसी भी चित्र या विवरण की गोपनीयता में बदलाव हेतु अनुरोध करें।',
                )}
              </li>
              <li>
                {t(
                  '3. Confirm Gotra, Kuldevta, and Kuldevi details with elder consensus.',
                  '3. गोत्र, कुलदेवता और कुलदेवी की पुष्टि वरिष्ठजनों की सहमति से भेजें।',
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-8 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('Send a Private Archive Message', 'निजी संदेश भेजें')}
            </h2>

            {!user ? (
              <div className="bg-[#EFEBF8] border border-[#DDD5EE] rounded-xl p-6 space-y-4">
                <p className="text-sm text-[#44403C] leading-relaxed">
                  {t(
                    'To protect the family archive from automated spam and ensure authentic family communication, please sign in with Google before sending an inquiry.',
                    'अभिलेखागार को स्पैम से सुरक्षित रखने के लिए संदेश भेजने से पहले गूगल से साइन इन करें।',
                  )}
                </p>
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  className="btn-royal"
                >
                  {t('Sign In with Google', 'गूगल से साइन इन करें')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {sent && (
                  <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg text-sm text-[#1B4332]">
                    {t(
                      'Your message has been securely delivered to the Archive Administrators.',
                      'आपका संदेश सुरक्षित रूप से एडमिन को प्राप्त हो गया है।',
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#52466B] mb-1">
                      {t('Your Name *', 'आपका नाम *')}
                    </label>
                    <input
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#52466B] mb-1">
                      {t('Current City', 'वर्तमान शहर')}
                    </label>
                    <input
                      value={senderCity}
                      onChange={(e) => setSenderCity(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Subject *', 'विषय *')}
                  </label>
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t('e.g. Lineage verification / Gotra update', 'जैसे: वंशावली सत्यापन / गोत्र विवरण')}
                    className="w-full px-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Message *', 'संदेश *')}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-royal"
                >
                  <Send className="w-4 h-4" />
                  <span>{sending ? t('Sending...', 'भेजा जा रहा है...') : t('Send Inquiry', 'संदेश भेजें')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
