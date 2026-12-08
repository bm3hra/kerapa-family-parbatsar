import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  Edit3,
  GitBranch,
  Heart,
  Lock,
  Plus,
  Search,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { FamilyMember, MemberPrivateContact } from '../types/archive';
import { HeritageImage } from '../components/HeritageImage';
import { PageHeader } from '../components/PageHeader';
import { formatCelebrationDate } from '../lib/celebrations';

export function MembersDirectoryPage() {
  const { language, t, members, branches, user, isAdmin, saveMember, signInWithGoogle } = useArchive();
  const [searchParams] = useSearchParams();

  const [queryText, setQueryText] = useState('');
  const [branchFilter, setBranchFilter] = useState(searchParams.get('branch') || 'all');
  const [genFilter, setGenFilter] = useState('all');
  const [livingFilter, setLivingFilter] = useState<'all' | 'living' | 'ancestor'>('all');
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Submission form state
  const [fullName, setFullName] = useState('');
  const [fullNameHi, setFullNameHi] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [generation, setGeneration] = useState(3);
  const [branchId, setBranchId] = useState(branches[0]?.id || 'branch_mool_parbatsar');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [spouseName, setSpouseName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [marriageAnniversary, setMarriageAnniversary] = useState('');
  const [education, setEducation] = useState('');
  const [profession, setProfession] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('Rajasthan');
  const [country, setCountry] = useState('India');
  const [nativeVillage, setNativeVillage] = useState('Parbatsar');
  const [bio, setBio] = useState('');
  const [isLiving, setIsLiving] = useState(true);
  const [isMinor, setIsMinor] = useState(false);
  const [visibility, setVisibility] = useState<'public' | 'family'>('public');
  const [privatePhone, setPrivatePhone] = useState('');
  const [privateEmail, setPrivateEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState('');

  const branchMap = useMemo(() => {
    const map = new Map<string, string>();
    branches.forEach((b) => map.set(b.id, t(b.name, b.nameHi)));
    return map;
  }, [branches, t]);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return members.filter((m) => {
      if (branchFilter !== 'all' && m.branchId !== branchFilter) return false;
      if (genFilter !== 'all' && String(m.generation) !== genFilter) return false;
      if (livingFilter === 'living' && !m.isLiving) return false;
      if (livingFilter === 'ancestor' && m.isLiving) return false;
      if (q) {
        const hay = `${m.fullName} ${m.fullNameHi} ${m.city || ''} ${m.country || ''} ${m.profession || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [members, branchFilter, genFilter, livingFilter, queryText]);

  const generations = useMemo(() => {
    return Array.from(new Set(members.map((m) => m.generation))).sort((a, b) => a - b);
  }, [members]);

  const handleSubmitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setSubmitting(true);
    setSubmitNotice('');
    try {
      const id = `mem_${Date.now()}`;
      await saveMember(
        {
          id,
          fullName: fullName.trim(),
          fullNameHi: fullNameHi.trim() || fullName.trim(),
          gender,
          generation,
          branchId,
          fatherName: fatherName.trim() || undefined,
          motherName: motherName.trim() || undefined,
          spouseName: spouseName.trim() || undefined,
          birthYear: birthYear.trim() || undefined,
          birthDate: birthDate.trim() || undefined,
          marriageAnniversary: marriageAnniversary.trim() || undefined,
          isLiving,
          isMinor,
          education: education.trim() || undefined,
          profession: profession.trim() || undefined,
          city: city.trim() || undefined,
          state: stateName.trim() || undefined,
          country: country.trim() || undefined,
          nativeVillage: nativeVillage.trim() || 'Parbatsar',
          bio: bio.trim() || undefined,
          visibility: isMinor ? 'family' : visibility,
          status: isAdmin ? 'approved' : 'pending',
          isVerified: isAdmin,
          isDemoData: false,
        },
        privatePhone || privateEmail
          ? { phone: privatePhone, email: privateEmail, consentGiven: true }
          : undefined,
      );
      setSubmitNotice(
        isAdmin
          ? t('Profile saved and published.', 'सदस्य विवरण सफलतापूर्वक सुरक्षित व प्रकाशित किया गया।')
          : t(
              'Profile submitted for Admin verification. Thank you!',
              'सदस्य विवरण एडमिन सत्यापन के लिए भेजा गया। धन्यवाद!',
            ),
      );
      setFullName('');
      setFullNameHi('');
      setFatherName('');
      setMotherName('');
      setSpouseName('');
      setBirthYear('');
      setBirthDate('');
      setMarriageAnniversary('');
      setPrivatePhone('');
      setPrivateEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        kickerEn="Directory · Members"
        kickerHi="पारिवारिक सदस्य निर्देशिका"
        titleEn="Family Members Directory"
        titleHi="परिवार के सदस्य"
        subtitleEn="Search verified and sample family profiles across generations and cities. Private contact details and minor records remain protected."
        subtitleHi="सभी पीढ़ियों और नगरों में निवासरत परिवार के सदस्यों की सुरक्षित सूची। निजी संपर्क जानकारी गोपनीय रखी जाती है।"
        isDemo={members.some((m) => m.isDemoData)}
        actions={
          user ? (
            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="btn-royal btn-royal-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t('Submit Member Profile', 'नया सदस्य जोड़ें')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="btn-royal btn-royal-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t('Sign In to Add Member', 'सदस्य जोड़ने हेतु लॉगिन करें')}</span>
            </button>
          )
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Search & Filter Toolbar */}
        <div className="archive-card p-4 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#52466B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder={t('Search by name, city, or profession...', 'नाम, शहर या व्यवसाय से खोजें...')}
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg focus:outline-none focus:border-[#240E4E]"
            />
          </div>

          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg"
          >
            <option value="all">{t('All Branches', 'सभी शाखाएँ')}</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {t(b.name, b.nameHi)}
              </option>
            ))}
          </select>

          <select
            value={genFilter}
            onChange={(e) => setGenFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-[#F7F5FB] border border-[#CFC3E6] rounded-lg"
          >
            <option value="all">{t('All Generations', 'सभी पीढ़ियां')}</option>
            {generations.map((g) => (
              <option key={g} value={String(g)}>
                {t(`Generation ${g}`, `पीढ़ी ${g}`)}
              </option>
            ))}
          </select>

          <div className="inline-flex p-1 bg-[#EFEBF8] rounded-lg">
            {(['all', 'living', 'ancestor'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setLivingFilter(st)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  livingFilter === st ? 'bg-white text-[#240E4E] shadow-xs' : 'text-[#52466B]'
                }`}
              >
                {st === 'all'
                  ? t('All', 'सभी')
                  : st === 'living'
                  ? t('Living', 'वर्तमान')
                  : t('Ancestors', 'पूर्वज')}
              </button>
            ))}
          </div>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((m) => (
            <Link
              key={m.id}
              to={`/members/${m.id}`}
              className="group archive-card-interactive p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[#52466B]">
                  <span className="font-semibold text-[#240E4E] tabular-nums">
                    {t(`Gen ${m.generation}`, `पीढ़ी ${m.generation}`)}
                  </span>
                  <span>
                    {m.status === 'pending'
                      ? t('Pending Approval', 'सत्यापन शेष')
                      : m.isDemoData
                      ? t('DEMO DATA', 'नमूना डेटा')
                      : m.isVerified
                      ? t('Verified', 'सत्यापित')
                      : t('Approved', 'स्वीकृत')}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-16 rounded-xl overflow-hidden border border-[#DDD5EE] bg-[#EFEBF8] shrink-0 flex items-center justify-center">
                    {m.photoUrl ? (
                      <HeritageImage
                        src={m.photoUrl}
                        alt={t(m.fullName, m.fullNameHi)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-serif text-xl font-bold text-[#240E4E]">
                        {m.fullName.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl font-semibold text-[#1A1030] group-hover:text-[#240E4E] transition-colors">
                      {t(m.fullName, m.fullNameHi)}
                    </h2>
                    <p className="text-xs text-[#52466B] mt-0.5 truncate">
                      {branchMap.get(m.branchId) || m.branchId}
                    </p>
                  </div>
                </div>

                <div className="text-sm text-[#44403C] space-y-1 pt-2 border-t border-[#DDD5EE]/70">
                  {m.profession && <p className="truncate">{m.profession}</p>}
                  <p className="text-xs text-[#52466B]">
                    {m.city ? `${m.city}, ${m.country || 'India'}` : m.nativeVillage}
                    {m.nativeVillage && m.city && m.city !== m.nativeVillage
                      ? ` · ${t('Native', 'मूल')}: ${m.nativeVillage}`
                      : ''}
                  </p>
                  {(m.birthDate || m.marriageAnniversary) && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-[#240E4E]">
                      {m.birthDate && (
                        <span className="inline-flex items-center gap-1">
                          <Cake className="w-3.5 h-3.5 text-[#8A6D00] shrink-0" />
                          <span>{formatCelebrationDate(m.birthDate, language)}</span>
                        </span>
                      )}
                      {m.marriageAnniversary && (
                        <span className="inline-flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5 text-[#8A6D00] shrink-0" />
                          <span>{formatCelebrationDate(m.marriageAnniversary, language)}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-[#240E4E]">
                <span>{t('View Profile', 'प्रोफ़ाइल देखें')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Submit Member Profile Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#F7F5FB] border border-[#DDD5EE] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#DDD5EE] pb-4">
              <h2 className="font-serif text-2xl font-bold text-[#1A1030]">
                {t('Submit Family Member Profile', 'परिवार सदस्य विवरण जोड़ें')}
              </h2>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="p-2 rounded-lg border border-[#DDD5EE] bg-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitNotice && (
              <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg text-sm text-[#1B4332]">
                {submitNotice}
              </div>
            )}

            <form onSubmit={handleSubmitProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Full Name (English) *', 'पूरा नाम (अंग्रेज़ी) *')}
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Full Name (Hindi)', 'पूरा नाम (हिन्दी)')}
                  </label>
                  <input
                    value={fullNameHi}
                    onChange={(e) => setFullNameHi(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Family Branch', 'परिवार शाखा')}
                  </label>
                  <select
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  >
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {t(b.name, b.nameHi)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#52466B] mb-1">
                      {t('Generation', 'पीढ़ी')}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={generation}
                      onChange={(e) => setGeneration(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#52466B] mb-1">
                      {t('Gender', 'लिंग')}
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    >
                      <option value="male">{t('Male', 'पुरुष')}</option>
                      <option value="female">{t('Female', 'महिला')}</option>
                      <option value="other">{t('Other', 'अन्य')}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t("Father's Name", 'पिता का नाम')}
                  </label>
                  <input
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t("Mother's Name", 'माता का नाम')}
                  </label>
                  <input
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Spouse Name', 'जीवनसाथी का नाम')}
                  </label>
                  <input
                    value={spouseName}
                    onChange={(e) => setSpouseName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Birthday (Date of Birth)', 'जन्मदिन (जन्म तिथि)')}
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Marriage Anniversary', 'विवाह वर्षगाँठ')}
                  </label>
                  <input
                    type="date"
                    value={marriageAnniversary}
                    onChange={(e) => setMarriageAnniversary(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Birth Year (if exact date unknown)', 'जन्म वर्ष (यदि तिथि ज्ञात न हो)')}
                  </label>
                  <input
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    placeholder="e.g. 1985"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Education', 'शिक्षा')}
                  </label>
                  <input
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Profession', 'व्यवसाय / सेवा')}
                  </label>
                  <input
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('Current City', 'वर्तमान शहर')}
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52466B] mb-1">
                    {t('State / Country', 'राज्य / देश')}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      placeholder="State"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    />
                    <input
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Country"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#52466B] mb-1">
                  {t('Native Village', 'पैतृक गांव / नगर')}
                </label>
                <input
                  value={nativeVillage}
                  onChange={(e) => setNativeVillage(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#52466B] mb-1">
                  {t('Short Biography', 'संक्षिप्त जीवन परिचय')}
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                />
              </div>

              {/* Privacy & Minor Safeguards */}
              <div className="bg-[#EFEBF8] border border-[#DDD5EE] rounded-xl p-4 space-y-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold">
                  {t('Privacy & Contact Protection (Private by Default)', 'गोपनीयता एवं सुरक्षा')}
                </p>
                <div className="flex flex-wrap gap-5 text-sm">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isLiving}
                      onChange={(e) => setIsLiving(e.target.checked)}
                    />
                    <span>{t('Living Member', 'वर्तमान जीवित सदस्य')}</span>
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isMinor}
                      onChange={(e) => {
                        setIsMinor(e.target.checked);
                        if (e.target.checked) setVisibility('family');
                      }}
                    />
                    <span>{t('Under 18 (Protected Minor — Family Login Only)', '18 वर्ष से कम (केवल परिवार लॉगिन)')}</span>
                  </label>
                </div>

                {!isMinor && (
                  <div>
                    <label className="block text-xs font-medium text-[#52466B] mb-1">
                      {t('Directory Visibility', 'प्रोफ़ाइल दृश्यता')}
                    </label>
                    <select
                      value={visibility}
                      onChange={(e) => setVisibility(e.target.value as 'public' | 'family')}
                      className="px-3 py-1.5 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    >
                      <option value="public">{t('Public Heritage Archive', 'सार्वजनिक अभिलेख')}</option>
                      <option value="family">{t('Family Members Only (Behind Login)', 'केवल लॉगिन किए परिवारजन')}</option>
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <input
                    value={privatePhone}
                    onChange={(e) => setPrivatePhone(e.target.value)}
                    placeholder={t('Private Phone (Never Public)', 'निजी फोन नंबर (सार्वजनिक नहीं)')}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                  <input
                    value={privateEmail}
                    onChange={(e) => setPrivateEmail(e.target.value)}
                    placeholder={t('Private Email (Never Public)', 'निजी ईमेल (सार्वजनिक नहीं)')}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="btn-royal-secondary btn-royal-sm"
                >
                  {t('Cancel', 'रद्द करें')}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-royal btn-royal-sm"
                >
                  {submitting ? t('Saving...', 'सुरक्षित हो रहा है...') : t('Submit Profile', 'विवरण भेजें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function MemberProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { language, t, members, branches, user, isAdmin, getMemberPrivateContact, updateMemberCelebrations } = useArchive();
  const [privateContact, setPrivateContact] = useState<MemberPrivateContact | null>(null);
  const [editingDates, setEditingDates] = useState(false);
  const [editBirthDate, setEditBirthDate] = useState('');
  const [editAnniversary, setEditAnniversary] = useState('');
  const [syncSpouseAnniv, setSyncSpouseAnniv] = useState(true);
  const [savingDates, setSavingDates] = useState(false);
  const [datesNotice, setDatesNotice] = useState('');

  const member: FamilyMember | undefined = members.find((m) => m.id === id);
  const branch = branches.find((b) => b.id === member?.branchId);

  useEffect(() => {
    setEditBirthDate(member?.birthDate || '');
    setEditAnniversary(member?.marriageAnniversary || '');
    setEditingDates(false);
    setDatesNotice('');
  }, [member?.id, member?.birthDate, member?.marriageAnniversary]);

  useEffect(() => {
    let active = true;
    if (member && user && (isAdmin || member.createdBy === user.uid)) {
      getMemberPrivateContact(member.id).then((res) => {
        if (active) setPrivateContact(res);
      });
    } else {
      setPrivateContact(null);
    }
    return () => {
      active = false;
    };
  }, [member, user, isAdmin, getMemberPrivateContact]);

  const handleSaveDates = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!member) return;
    setSavingDates(true);
    setDatesNotice('');
    try {
      await updateMemberCelebrations(member.id, {
        birthDate: editBirthDate,
        marriageAnniversary: editAnniversary,
        syncSpouse: syncSpouseAnniv,
      });
      setDatesNotice(t('Birthday & anniversary updated.', 'जन्मदिन एवं विवाह वर्षगाँठ सुरक्षित हो गई।'));
      setEditingDates(false);
    } finally {
      setSavingDates(false);
    }
  };

  if (!member) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#1A1030]">
          {t('Member record not found', 'सदस्य विवरण उपलब्ध नहीं है')}
        </h1>
        <Link to="/members" className="text-sm font-medium text-[#240E4E] hover:underline">
          {t('Return to Members Directory', 'सदस्य सूची पर लौटें')}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        kickerEn={`Generation ${member.generation} · ${branch ? branch.name : member.branchId}`}
        kickerHi={`पीढ़ी ${member.generation} · ${branch ? branch.nameHi : member.branchId}`}
        titleEn={member.fullName}
        titleHi={member.fullNameHi}
        subtitleEn={`${member.profession || t('Kerapa Family Member', 'केरापा परिवार सदस्य')} · ${member.city ? `${member.city}, ${member.country || 'India'}` : member.nativeVillage}`}
        subtitleHi={`${member.profession || 'केरापा परिवार सदस्य'} · ${member.city ? `${member.city}, ${member.country || 'भारत'}` : member.nativeVillage}`}
        isDemo={member.isDemoData}
        isVerified={member.isVerified}
        actions={
          <Link
            to="/members"
            className="btn-royal-secondary btn-royal-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('All Members', 'सभी सदस्य')}</span>
          </Link>
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-6">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#CFC3E6] bg-[#EFEBF8] shadow-sm flex items-center justify-center">
            {member.photoUrl ? (
              <HeritageImage
                src={member.photoUrl}
                alt={t(member.fullName, member.fullNameHi)}
                fallbackTitle={t(member.fullName, member.fullNameHi)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <span className="font-serif text-6xl font-bold text-[#240E4E]">
                {member.fullName.charAt(0)}
              </span>
            )}
          </div>

          <div className="bg-white border border-[#DDD5EE] rounded-xl p-5 space-y-3 text-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>{t('Private Contact Record', 'निजी संपर्क विवरण')}</span>
            </div>
            {privateContact ? (
              <div className="space-y-2 text-sm text-[#1A1030]">
                {privateContact.phone && <p>{t('Phone', 'फोन')}: {privateContact.phone}</p>}
                {privateContact.email && <p>{t('Email', 'ईमेल')}: {privateContact.email}</p>}
                {privateContact.exactBirthDate && <p>{t('DOB', 'जन्म तिथि')}: {privateContact.exactBirthDate}</p>}
              </div>
            ) : (
              <p className="text-xs text-[#52466B] leading-relaxed">
                {t(
                  'Phone numbers and exact personal contact details are never displayed publicly. Only the profile owner or verified Admin can access private contact records.',
                  'फोन नंबर और व्यक्तिगत संपर्क विवरण कभी सार्वजनिक नहीं किए जाते। केवल प्रोफ़ाइल स्वामी या एडमिन ही इसे देख सकते हैं।',
                )}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          {(member.bio || member.bioHi) && (
            <div className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-8 space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t('Biography & Life Sketch', 'जीवन परिचय')}
              </h2>
              <p className="text-base text-[#44403C] leading-relaxed">
                {t(member.bio || '', member.bioHi || '')}
              </p>
            </div>
          )}

          <div className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t('Lineage & Profile Ledger', 'वंशावली एवं व्यक्तिगत विवरण')}
              </h2>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setEditingDates((v) => !v)}
                  className="btn-royal-secondary btn-royal-sm"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t('Edit Birthday / Anniversary', 'जन्मदिन / वर्षगाँठ जोड़ें')}</span>
                </button>
              )}
            </div>

            {datesNotice && (
              <div className="p-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg text-xs text-[#1B4332]">
                {datesNotice}
              </div>
            )}

            {isAdmin && editingDates && (
              <form
                onSubmit={handleSaveDates}
                className="p-4 bg-[#EFEBF8] border border-[#CFC3E6] rounded-xl space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#240E4E] mb-1">
                      {t('Birthday (Date of Birth)', 'जन्मदिन (जन्म तिथि)')}
                    </label>
                    <input
                      type="date"
                      value={editBirthDate}
                      onChange={(e) => setEditBirthDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#240E4E] mb-1">
                      {t('Marriage Anniversary', 'विवाह वर्षगाँठ')}
                    </label>
                    <input
                      type="date"
                      value={editAnniversary}
                      onChange={(e) => setEditAnniversary(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CFC3E6] rounded-lg"
                    />
                  </div>
                </div>
                {member.spouseId && (
                  <label className="inline-flex items-center gap-2 text-xs text-[#52466B]">
                    <input
                      type="checkbox"
                      checked={syncSpouseAnniv}
                      onChange={(e) => setSyncSpouseAnniv(e.target.checked)}
                    />
                    <span>
                      {t(
                        'Also save marriage anniversary on linked spouse profile',
                        'जीवनसाथी के प्रोफ़ाइल पर भी विवाह वर्षगाँठ स्वतः जोड़ें',
                      )}
                    </span>
                  </label>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingDates(false)}
                    className="btn-royal-secondary btn-royal-sm"
                  >
                    {t('Cancel', 'रद्द करें')}
                  </button>
                  <button
                    type="submit"
                    disabled={savingDates}
                    className="btn-royal btn-royal-sm"
                  >
                    {savingDates ? t('Saving...', 'सुरक्षित हो रहा है...') : t('Save Dates', 'तिथियाँ सुरक्षित करें')}
                  </button>
                </div>
              </form>
            )}

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm border-t border-[#DDD5EE] pt-5">
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B] inline-flex items-center gap-1.5">
                  <Cake className="w-3.5 h-3.5 text-[#8A6D00]" />
                  <span>{t('Birthday', 'जन्मदिन')}</span>
                </dt>
                <dd className="font-medium text-[#1A1030] mt-1">
                  {member.birthDate
                    ? formatCelebrationDate(member.birthDate, language)
                    : member.birthYear
                    ? member.birthYear
                    : t('Not recorded', 'दर्ज नहीं')}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B] inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#8A6D00]" />
                  <span>{t('Marriage Anniversary', 'विवाह वर्षगाँठ')}</span>
                </dt>
                <dd className="font-medium text-[#1A1030] mt-1">
                  {member.marriageAnniversary
                    ? formatCelebrationDate(member.marriageAnniversary, language)
                    : t('Not recorded', 'दर्ज नहीं')}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t("Father's Name", 'पिता का नाम')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">{member.fatherName || t('Not recorded', 'दर्ज नहीं')}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t("Mother's Name", 'माता का नाम')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">{member.motherName || t('Not recorded', 'दर्ज नहीं')}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t('Spouse', 'जीवनसाथी')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">{member.spouseName || t('Not recorded', 'दर्ज नहीं')}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t('Children', 'संतान')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">
                  {member.childrenNames && member.childrenNames.length > 0
                    ? member.childrenNames.join(', ')
                    : t('Not recorded', 'दर्ज नहीं')}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t('Education', 'शिक्षा')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">{member.education || t('Not recorded', 'दर्ज नहीं')}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t('Profession', 'व्यवसाय / कार्य')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">{member.profession || t('Not recorded', 'दर्ज नहीं')}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t('Current City & Country', 'वर्तमान निवास')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">
                  {member.city ? `${member.city}${member.state ? `, ${member.state}` : ''}, ${member.country || 'India'}` : t('Not shared', 'साझा नहीं')}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#52466B]">{t('Native Village', 'पैतृक गांव / नगर')}</dt>
                <dd className="font-medium text-[#1A1030] mt-1">{member.nativeVillage}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BranchesPage() {
  const { t, branches, members } = useArchive();

  return (
    <div>
      <PageHeader
        kickerEn="Lineage Structure · Shakhas"
        kickerHi="परिवार शाखाएँ"
        titleEn="Kerapa Family Branches"
        titleHi="केरापा परिवार की शाखाएँ"
        subtitleEn="Explore distinct branches descending from the ancestral Parbatsar household and view members within each lineage."
        subtitleHi="मूल परबतसर परिवार से विकसित विभिन्न शाखाओं और उनके सदस्यों का परिचय।"
        isDemo={branches.some((b) => b.isDemoData)}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((branch) => {
          const count = members.filter((m) => m.branchId === branch.id).length;
          return (
            <div
              key={branch.id}
              className="archive-card-interactive p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#52466B]">
                  <span className="inline-flex items-center gap-1.5 text-[#240E4E] font-semibold uppercase tracking-[0.12em]">
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>{t(`Branch ${branch.order}`, `शाखा ${branch.order}`)}</span>
                  </span>
                  <span className="tabular-nums">
                    {count} {t('members', 'सदस्य')}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                  {t(branch.name, branch.nameHi)}
                </h2>

                {(branch.patriarchName || branch.patriarchNameHi) && (
                  <p className="text-xs text-[#52466B]">
                    <span className="font-medium text-[#1A1030]">{t('Branch Elder', 'शाखा प्रमुख')}:</span>{' '}
                    {t(branch.patriarchName || '', branch.patriarchNameHi || '')}
                  </p>
                )}

                {branch.originPlace && (
                  <p className="text-xs text-[#8A6D00] font-medium">{branch.originPlace}</p>
                )}

                {(branch.description || branch.descriptionHi) && (
                  <p className="text-sm text-[#52466B] leading-relaxed">
                    {t(branch.description || '', branch.descriptionHi || '')}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#DDD5EE] flex items-center justify-between text-xs font-medium">
                <Link
                  to={`/tree?branch=${branch.id}`}
                  className="text-[#240E4E] hover:underline inline-flex items-center gap-1"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{t('View in Tree', 'वंशावली देखें')}</span>
                </Link>
                <Link
                  to={`/members?branch=${branch.id}`}
                  className="text-[#1B4332] hover:underline inline-flex items-center gap-1"
                >
                  <span>{t('Branch Directory', 'सदस्य सूची')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
