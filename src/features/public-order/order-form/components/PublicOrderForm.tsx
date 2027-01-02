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

function SectionHeader({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <header className="mb-6">
      <h2 className="mt-1 flex items-center gap-2 font-ik-title text-lg text-ik-title sm:text-xl">
         <span className="ik-icon-star size-5.5 shrink-0" aria-hidden="true" />
        {title}
      </h2>
      <p className="mt-1 text-sm text-ik-mut">{desc}</p>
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
  className="ik-form-scope ik-panel-star px-4 py-6 sm:p-8"
>

  <FieldGroup>
    <div className="ik-dot-sections">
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
                  className={`${inputCls} ik-input`}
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
                    className={`${inputCls} ik-input`}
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
                    <div className='ik-upload'>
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
                className="ik-btn-line h-11 px-4 text-sm"
              >
                <Plus className="mr-1.5 size-4 " />
                Tambah barang
              </Button>
            </div>

            <div className="mt-4 space-y-3 sm:mt-0">
              {itemsField.state.value.map((_, index) => (
                <div
                  key={index}
                  className="rounded-[26px] bg-ik-lilac p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-ik-ink">
                      Barang {String(index + 1).padStart(2, "0")}
                    </span>

                    {itemsField.state.value.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Hapus barang ${index + 1}`}
                        className="size-8 rounded-full text-ik-rose hover:bg-rose-50 hover:text-rose-600"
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
                                className={`${inputCls} ik-input`}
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
                                className={`${inputCls} ik-input`}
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
                            <span className="font-normal text-ik-mut">
                              (opsional)
                            </span>
                          </FieldLabel>
                          <Input
                            aria-label="Catatan barang"
                            placeholder="Ukuran, warna, atau detail lainnya"
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            className={`${inputCls} ik-input`}
                            maxLength={ORDER_LIMITS.itemNote}
                          />
                        </Field>
                      )}
                    </form.Field>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-baseline justify-between border-t border-ik-sky-line pt-4">
              <span className="text-sm text-ik-ink">Total jenis barang</span>
              <span className="text-lg font-bold text-ik-ink">
                {itemsField.state.value.length}{" "}
                <span className="text-sm text-ik-ink">barang</span>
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
        <p className="text-sm leading-5">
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
            className="ik-btn ik-btn-main group h-13 w-full text-base transition-all disabled:opacity-60"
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