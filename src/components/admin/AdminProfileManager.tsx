"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CheckCircleIcon,
  PlusIcon,
  TrashBinIcon,
} from "@/components/tailadmin/icons";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { TaBadge } from "@/components/tailadmin/ui/badge";
import { TaButton } from "@/components/tailadmin/ui/button";
import TaComponentCard from "@/components/tailadmin/ui/component-card";
import {
  TaInput,
  TaLabel,
  TaTextarea,
} from "@/components/tailadmin/ui/form-controls";
import TaPageBreadcrumb from "@/components/tailadmin/ui/page-breadcrumb";
import type { SiteProfile } from "@/data/portfolio";

interface AdminProfileManagerProps {
  profile: SiteProfile;
  isSaving: boolean;
  onHomeClick: () => void;
  onSaveProfile: (nextProfile: SiteProfile) => Promise<void>;
}

export default function AdminProfileManager({
  profile,
  isSaving,
  onHomeClick,
  onSaveProfile,
}: AdminProfileManagerProps) {
  const [form, setForm] = useState<SiteProfile>(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSaveProfile({
      ...form,
      firstName: form.firstName.trim() || "IVAN",
      lastName: form.lastName.trim() || "PRASETYA",
      fullName: form.fullName.trim() || "Ivan Prasetya",
      brandName: form.brandName.trim() || "Ivan Prasetya.",
      portraitUrl: form.portraitUrl.trim() || "/images/hero-portrait.png",
      socials: form.socials.filter((s) => s.name.trim() && s.href.trim()),
    });
  };

  const addSocial = () => {
    setForm((prev) => ({
      ...prev,
      socials: [
        ...prev.socials,
        { name: "GitHub", href: "https://github.com", label: "GitHub" },
      ],
    }));
  };

  const removeSocial = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== idx),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <TaPageBreadcrumb
        pageTitle="Profil, Hero & Sosial Media"
        subtitle="Ubah nama display Hero, foto potret, bio, email kontak, dan sosial media."
        onHomeClick={onHomeClick}
        actions={
          <TaButton type="submit" disabled={isSaving}>
            <CheckCircleIcon className="size-4" aria-hidden="true" />
            <span>{isSaving ? "Menyimpan..." : "Simpan Profil"}</span>
          </TaButton>
        }
      />

      {/* TailAdmin UserMetaCard Style Header Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:text-left">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
              <img
                src={form.portraitUrl || "/images/hero-portrait.png"}
                alt={`Foto ${form.fullName}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                  {form.fullName}
                </h3>
                <TaBadge color="success" size="sm">
                  {form.availabilityId}
                </TaBadge>
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {form.roleTitle} &middot; {form.location}
              </p>
              <p className="mt-2 text-xs font-semibold tracking-wide text-gray-700 uppercase dark:text-gray-300">
                Display Hero: {form.firstName} {form.lastName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 xl:justify-end">
            {form.socials.map((soc, i) => (
              <TaBadge key={`${soc.name}-${i}`} color="gray" size="default">
                {soc.name}
              </TaBadge>
            ))}
          </div>
        </div>
      </div>

      {/* Section 1: Identity & Hero */}
      <TaComponentCard
        title="Identitas & Bagian Hero"
        desc="Pengaturan teks besar di atas lipatan dan foto potret utama"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="prof-first">
                Nama Depan Display (Outline)
              </TaLabel>
              <TaInput
                id="prof-first"
                value={form.firstName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, firstName: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="prof-last">
                Nama Belakang Display (Solid)
              </TaLabel>
              <TaInput
                id="prof-last"
                value={form.lastName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, lastName: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="prof-full">
                Nama Lengkap (Navbar &amp; Tentang)
              </TaLabel>
              <TaInput
                id="prof-full"
                value={form.fullName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, fullName: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="prof-brand">Brand Footer</TaLabel>
              <TaInput
                id="prof-brand"
                value={form.brandName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, brandName: e.target.value }))
                }
              />
            </div>
          </div>

          <div>
            <TaLabel htmlFor="prof-role">
              Judul Peran (Hero Role Title)
            </TaLabel>
            <TaInput
              id="prof-role"
              value={form.roleTitle}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, roleTitle: e.target.value }))
              }
            />
          </div>

          <div>
            <TaLabel htmlFor="prof-hero-summary">Ringkasan Hero</TaLabel>
            <TaTextarea
              id="prof-hero-summary"
              rows={2}
              value={form.heroSummary}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, heroSummary: e.target.value }))
              }
            />
          </div>

          <ImageUploadField
            label="Foto Potret Hero"
            value={form.portraitUrl}
            onChange={(url) =>
              setForm((prev) => ({ ...prev, portraitUrl: url }))
            }
            helperText="Disarankan PNG transparan rasio persegi agar rapi di belakang teks Hero."
          />
        </div>
      </TaComponentCard>

      {/* Section 2: Contact & About */}
      <TaComponentCard
        title="Kontak, Ketersediaan & Bagian Tentang"
        desc="Informasi email penerima form kontak, lokasi, dan ringkasan profil"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <TaLabel htmlFor="prof-email">Email Kontak</TaLabel>
              <TaInput
                id="prof-email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="prof-location">Lokasi</TaLabel>
              <TaInput
                id="prof-location"
                value={form.location}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, location: e.target.value }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="prof-avail-id">
                Status Ketersediaan (Footer)
              </TaLabel>
              <TaInput
                id="prof-avail-id"
                value={form.availabilityId}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    availabilityId: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <TaLabel htmlFor="prof-avail">Label Status (Inggris)</TaLabel>
              <TaInput
                id="prof-avail"
                value={form.availability}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    availability: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <div>
            <TaLabel htmlFor="prof-about-title">Judul Bagian Tentang</TaLabel>
            <TaInput
              id="prof-about-title"
              value={form.aboutTitle}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, aboutTitle: e.target.value }))
              }
            />
          </div>

          <div>
            <TaLabel htmlFor="prof-about-body">
              Deskripsi Bagian Tentang
            </TaLabel>
            <TaTextarea
              id="prof-about-body"
              rows={3}
              value={form.aboutBody}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, aboutBody: e.target.value }))
              }
            />
          </div>
        </div>
      </TaComponentCard>

      {/* Section 3: Social Links */}
      <TaComponentCard
        title="Tautan Sosial Media"
        desc="Ditampilkan pada kartu Hero kanan bawah dan Footer"
        action={
          <TaButton type="button" variant="outline" size="sm" onClick={addSocial}>
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>Tambah Tautan</span>
          </TaButton>
        }
      >
        <div className="space-y-3">
          {form.socials.map((social, idx) => (
            <div
              key={`${social.name}-${idx}`}
              className="grid grid-cols-1 gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:grid-cols-12 sm:items-end dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="sm:col-span-3">
                <TaLabel htmlFor={`soc-name-${idx}`}>Platform</TaLabel>
                <TaInput
                  id={`soc-name-${idx}`}
                  value={social.name}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) =>
                        i === idx ? { ...s, name: e.target.value } : s
                      ),
                    }))
                  }
                />
              </div>
              <div className="sm:col-span-5">
                <TaLabel htmlFor={`soc-href-${idx}`}>URL Profil</TaLabel>
                <TaInput
                  id={`soc-href-${idx}`}
                  value={social.href}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) =>
                        i === idx ? { ...s, href: e.target.value } : s
                      ),
                    }))
                  }
                />
              </div>
              <div className="sm:col-span-3">
                <TaLabel htmlFor={`soc-label-${idx}`}>
                  Label Aksesibilitas
                </TaLabel>
                <TaInput
                  id={`soc-label-${idx}`}
                  value={social.label}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) =>
                        i === idx ? { ...s, label: e.target.value } : s
                      ),
                    }))
                  }
                />
              </div>
              <div className="sm:col-span-1">
                <TaButton
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeSocial(idx)}
                  aria-label={`Hapus sosial media ${social.name}`}
                  className="w-full text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <TrashBinIcon className="size-4" aria-hidden="true" />
                </TaButton>
              </div>
            </div>
          ))}
        </div>
      </TaComponentCard>

      <div className="flex justify-end">
        <TaButton type="submit" size="lg" disabled={isSaving}>
          <CheckCircleIcon className="size-4" aria-hidden="true" />
          <span>
            {isSaving ? "Menyimpan..." : "Simpan Perubahan Profil"}
          </span>
        </TaButton>
      </div>
    </form>
  );
}
