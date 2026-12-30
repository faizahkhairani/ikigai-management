import { useForm } from '@tanstack/react-form';
import {
  ArrowRight,
  LoaderCircle,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';
import { publicOrderSchema, ORDER_LIMITS, type PublicOrderFormValues } from '../schemas';
import type { SubmitPublicOrderPayload, SubmitPublicOrderResult } from '../types';
import ImagePicker from './ImagePicker';
import {inputCls} from '@/lib/styles';
import { IDENTIFIER_LABEL, normalizeIdentifier } from '@/lib/customer';
import { compressImage } from '@/lib/compressImage';

const emptyItem = { name: '', qty: '1', note: '' };

const defaultValues: PublicOrderFormValues = {
  identifier: '',
  resiThailand: '',
  resiImage: null,
  items: [{ ...emptyItem }],
};

type Props = {
  onSubmit: (payload: SubmitPublicOrderPayload) => Promise<SubmitPublicOrderResult>;
  onSuccess: (trackingToken: string) => void;
};

function Sparkle({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg className={`shrink-0 fill-pastel-pink-text ${className}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C8.7 4.9 11.1 7.3 16 8C11.1 8.7 8.7 11.1 8 16C7.3 11.1 4.9 8.7 0 8C4.9 7.3 7.3 4.9 8 0Z" />
    </svg>
  );
}

function SectionHeader({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <header className="mb-6">
      <h2 className="mt-1 flex items-center gap-2 sm:text-xl font-extrabold tracking-tight text-slate-800">
         <Sparkle />
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-500">{desc}</p>
    </header>
  );
}

const PublicOrderForm = ({ onSubmit, onSuccess }: Props) => {
  const form = useForm({
    defaultValues,
    validators: { onSubmit: publicOrderSchema },
    onSubmit: async ({ value }) => {
      if (!value.resiImage) return; 
      const image = await compressImage(value.resiImage).catch(() => value.resiImage!);

      try {
        const result = await onSubmit({
          identifier: normalizeIdentifier(value.identifier),
          resiThailand: value.resiThailand.trim(),
          image,
          items: value.items.map((item) => ({
            name: item.name.trim(),
            qty: Number(item.qty),
            note: item.note.trim() || undefined,
          })),
        });
        onSuccess(result.trackingToken);
      } catch (err: any) {
        toast.add({
          type: 'error',
          description: err.response?.data?.error ?? 'Gagal mengirim order',
          priority: 'high',
        });
      }
    },
  });

  
return (
 <form
  onSubmit={(e) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  }}
  className="form-card"
>

  <FieldGroup>
    <div className="divide-y divide-stone-200/80">
      {/* 01 — Informasi pemesan */}
      <section className="pb-8">
        <SectionHeader
          title="01. Identitas Customer"
          desc="Username yang kamu pakai untuk menghubungi kami."
        />

        <form.Field name="identifier">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>{IDENTIFIER_LABEL}</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Contoh: adhya0160"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className={inputCls}
                />
                <FieldDescription>
                  Dipakai untuk melacak pesananmu di halaman tracking.
                </FieldDescription>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
      </section>

      {/* 02 — Informasi paket */}
      <section className="py-8">
        <SectionHeader
          title="02. Informasi paket"
          desc="Detail paket yang dikirim ke gudang Thailand."
        />

        <div className="space-y-5">
          <form.Field name="resiThailand">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Nomor resi paket</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    placeholder="Masukkan nomor resi"
                    className={inputCls}
                    maxLength={ORDER_LIMITS.resi}
                  />
                  <FieldDescription>
                    Gunakan nomor resi dari kurir atau marketplace.
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="resiImage">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Foto bukti resi</FieldLabel>
                    <div className='upload-box'>
                      <ImagePicker
                        id={field.name}
                        file={field.state.value}
                        onChange={field.handleChange}
                        isInvalid={isInvalid}
                      />
                    </div>
                  <FieldDescription>
                    Unggah foto resi atau struk paket, maksimal 2 MB.
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>

              );
            }}
          </form.Field>
        </div>
      </section>

      {/* 03 — Barang titipan */}
      <form.Field name="items" mode="array">
        {(itemsField) => (
          <section className="py-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <SectionHeader
                title="03. Detail Pesanan"
                desc="Informasi pesanan yang ingin kamu pesan."
              />

              <Button
                type="button"
                variant="pink"
                size="sm"
                disabled={itemsField.state.value.length >= ORDER_LIMITS.maxItems}
                onClick={() => itemsField.pushValue({ ...emptyItem })}
                className="px-3 py-4"
              >
                <Plus className="mr-1.5 size-4 " />
                Tambah barang
              </Button>
            </div>

            <div className="mt-4 space-y-3 sm:mt-0">
              {itemsField.state.value.map((_, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-pink-50 border-dashed border-pink-500 border p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-900">
                      Barang {String(index + 1).padStart(2, "0")}
                    </span>

                    {itemsField.state.value.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Hapus barang ${index + 1}`}
                        className="size-8 rounded-full text-pastel-pink-text hover:bg-rose-50 hover:text-rose-600"
                        onClick={() => itemsField.removeValue(index)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-[minmax(0,1fr)_76px] gap-3">
                      <form.Field name={`items[${index}].name`}>
                        {(field) => {
                          const isInvalid =
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid;
                          return (
                            <Field data-invalid={isInvalid}>
                              <FieldLabel>Nama barang</FieldLabel>
                              <Input
                                aria-label="Nama barang"
                                placeholder="Contoh: Cardigan"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) =>
                                  field.handleChange(e.target.value)
                                }
                                aria-invalid={isInvalid}
                                className={inputCls}
                                maxLength={ORDER_LIMITS.itemName}
                              />
                              {isInvalid && (
                                <FieldError errors={field.state.meta.errors} />
                              )}
                            </Field>
                          );
                        }}
                      </form.Field>

                      <form.Field name={`items[${index}].qty`}>
                        {(field) => {
                          const isInvalid =
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid;
                          return (
                            <Field data-invalid={isInvalid}>
                              <FieldLabel>Jumlah</FieldLabel>
                              <Input
                                aria-label="Jumlah"
                                type="number"
                                inputMode="numeric"
                                min={1}
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) =>
                                  field.handleChange(e.target.value)
                                }
                                aria-invalid={isInvalid}
                                className={inputCls}
                              />
                              {isInvalid && (
                                <FieldError errors={field.state.meta.errors} />
                              )}
                            </Field>
                          );
                        }}
                      </form.Field>
                    </div>

                    <form.Field name={`items[${index}].note`}>
                      {(field) => (
                        <Field>
                          <FieldLabel>
                            Catatan{" "}
                            <span className="font-normal text-stone-400">
                              (opsional)
                            </span>
                          </FieldLabel>
                          <Input
                            aria-label="Catatan barang"
                            placeholder="Ukuran, warna, atau detail lainnya"
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            className={inputCls}
                            maxLength={ORDER_LIMITS.itemNote}
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-stone-500 pt-4">
              <span className="text-sm text-black">Total jenis barang</span>
              <span className="font-serif text-lg text-stone-900">
                {itemsField.state.value.length}{" "}
                <span className="text-sm text-black">barang</span>
              </span>
            </div>
          </section>
        )}
      </form.Field>
    </div>

    {/* Submit */}
    <div className="space-y-4">
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" />
        <p className="text-xs leading-5">
          Pastikan nomor resi dan informasi barang sudah benar sebelum mengirim
          pesanan.
        </p>
      </div>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button
            type="submit"
            disabled={isSubmitting}
            variant="pink"
            className="group h-10 w-full rounded-full text-sm font-medium transition-all disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="mr-2 size-4 animate-spin" />
                Mengirim pesanan...
              </>
            ) : (
              <>
                Kirim order
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </Button>
        )}
      </form.Subscribe>
    </div>
  </FieldGroup>
</form>
);

};

export default PublicOrderForm;