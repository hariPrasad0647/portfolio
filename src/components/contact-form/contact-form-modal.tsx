import { Dispatch, Fragment, SetStateAction, useState } from "react";

import { Dialog, Transition } from "@headlessui/react";
import { XIcon } from "lucide-react";

import ContactForm, {
  type ContactFormValues,
} from "@/components/contact-form/contact-form";
import ContactMailToast, {
  type MailSentToastState,
} from "@/components/contact-form/contact-mail-toast";

export interface ContactFormModelProps {
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
}

export default function ContactFormModal({
  showModal,
  setShowModal,
}: ContactFormModelProps) {
  const [isSendingMail, setIsSendingMail] = useState(false);
  const [toastState, setToastState] = useState<MailSentToastState>({
    type: null,
    value: false,
    message: "",
  });

  const handleSubmit = async (values: ContactFormValues) => {
    setIsSendingMail(true);
    try {
      const response = await fetch("/api/sendmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        setToastState({
          type: "success",
          value: true,
          message: "Message sent — I'll get back to you soon",
        });
        setShowModal(false);
      } else {
        setToastState({
          type: response.status === 429 ? "warning" : "failure",
          value: true,
          message:
            response.status === 429
              ? "Rate limit: only 5 emails per hour"
              : "Oops! Unable to send email",
        });
      }
    } catch {
      setToastState({
        type: "failure",
        value: true,
        message: "Oops! Unable to send email",
      });
    }
    setIsSendingMail(false);
  };

  return (
    <>
      <Transition show={showModal} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-[200]"
          onClose={() => setShowModal(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-500"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-background/70 backdrop-blur-md" />
          </Transition.Child>

          {/* Slide-in drawer from the right */}
          <div className="fixed inset-0 flex justify-end">
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-[cubic-bezier(0.16,1,0.3,1)] duration-700"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in duration-300"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto bg-foreground px-6 py-8 text-background sm:rounded-l-[2rem] sm:px-10 sm:py-12">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">
                      (Contact) — Say hello
                    </span>
                    <Dialog.Title className="mt-4 font-display text-4xl font-bold leading-none sm:text-6xl">
                      Let&apos;s talk
                      <span className="text-accent">.</span>
                    </Dialog.Title>
                  </div>
                  <button
                    aria-label="Close contact form"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-background/20 transition-all duration-300 hover:rotate-90 hover:border-accent hover:bg-accent hover:text-accent-foreground"
                    onClick={() => setShowModal(false)}
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>
                <p className="mt-4 max-w-sm text-sm text-background/60">
                  Have a project, a role, or just a question? Drop a message and
                  it lands straight in my inbox.
                </p>
                <ContactForm
                  isSubmitting={isSendingMail}
                  handleSubmit={handleSubmit}
                />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
      <ContactMailToast toastState={toastState} showToast={setToastState} />
    </>
  );
}
