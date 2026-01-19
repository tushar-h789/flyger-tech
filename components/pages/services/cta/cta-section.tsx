"use client";

import * as React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import md from "@/public/images/team-members/md.jpg";
import AnimatedButton from "@/components/common/AnimatedButton";

type CTASectionProps = {
  person?: {
    name: string;
    role: string;
    imageSrc?: StaticImageData;
  };
  bookCallHref?: string;
};

const underlineInput =
  "h-10 rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 text-[15px] shadow-none " +
  "placeholder:text-neutral-400 focus-visible:ring-0 focus-visible:ring-offset-0";

const underlineTrigger =
  "h-10 w-full rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 text-[15px] shadow-none " +
  "focus:ring-0 focus:ring-offset-0";

export default function CTASection({
  person = {
    name: "SKM Rafid Al Islam",
    role: "Managing Director",
    imageSrc: md,
  },
  bookCallHref = "/book-a-call",
}: CTASectionProps) {
  return (
    <section className="bg-[#d7dde1] py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          {/* LEFT */}
          <div className="flex min-h-[520px] flex-col justify-between">
            <div>
              <h2 className="max-w-[18ch] text-4xl font-semibold leading-[1.12] tracking-tight text-neutral-900 sm:text-5xl">
                Have a project idea
                <br />
                in mind? Let&apos;s get
                <br />
                started
              </h2>

              <p className="mt-6 max-w-[55ch] text-sm leading-6 text-neutral-600">
                We&apos;ll schedule a call to discuss your idea. After discovery
                sessions, we&apos;ll send a proposal, and upon approval,
                we&apos;ll get started.
              </p>
            </div>

            <div className="mt-14">
              <div className="w-[150px]">
                <div className="relative aspect-square w-full overflow-hidden bg-neutral-200">
                  <Image
                    src={person.imageSrc || md}
                    alt={person.name}
                    fill
                    className=""
                    sizes="150px"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-base font-semibold text-neutral-900">
                    {person.name}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-neutral-600">
                    {person.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <Card className="rounded-none border border-black/5 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.10)]">
              <CardContent className="p-10 sm:p-12">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    // hook this to your API route if needed
                  }}
                  className="space-y-8"
                >
                  {/* Full name */}
                  <div className="space-y-3">
                    <Label className="text-xs font-semibold text-neutral-900">
                      Full Name
                    </Label>
                    <Input
                      className={underlineInput}
                      placeholder="Jane Cooper"
                      name="fullName"
                      autoComplete="name"
                    />
                  </div>

                  {/* Company + Email */}
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div className="space-y-3">
                      <Label className="text-xs font-semibold text-neutral-900">
                        Company name
                      </Label>
                      <Input
                        className={underlineInput}
                        placeholder="Ex. Tesla Inc"
                        name="company"
                        autoComplete="organization"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-xs font-semibold text-neutral-900">
                        Email*
                      </Label>
                      <Input
                        className={underlineInput}
                        placeholder="You@Example.Com"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  {/* Service + Budget */}
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div className="space-y-3">
                      <Label className="text-xs font-semibold text-neutral-900">
                        Service required*
                      </Label>

                      <Select>
                        <SelectTrigger className={underlineTrigger}>
                          <SelectValue placeholder="Select Your Service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="uiux">UI/UX Design</SelectItem>
                          <SelectItem value="web">Web Development</SelectItem>
                          <SelectItem value="mobile">
                            Mobile App Development
                          </SelectItem>
                          <SelectItem value="branding">Branding</SelectItem>
                          <SelectItem value="mvp">MVP Development</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-xs font-semibold text-neutral-900">
                        Project budget*
                      </Label>

                      <Select>
                        <SelectTrigger className={underlineTrigger}>
                          <SelectValue placeholder="Select Your Range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5-10">$5k – $10k</SelectItem>
                          <SelectItem value="10-25">$10k – $25k</SelectItem>
                          <SelectItem value="25-50">$25k – $50k</SelectItem>
                          <SelectItem value="50+">$50k+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3">
                    <Label className="text-xs font-semibold text-neutral-900">
                      Project details*
                    </Label>
                    <Textarea
                      className={
                        "min-h-[96px] resize-none rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 text-[15px] " +
                        "shadow-none placeholder:text-neutral-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                      }
                      placeholder="Tell us more about your idea"
                      name="details"
                      required
                    />
                  </div>

                  {/* <Button
                    type="submit"
                    className="h-12 w-full rounded-full bg-neutral-950 text-sm font-semibold text-white hover:bg-neutral-900"
                  >
                    Send inquiry
                  </Button> */}
                  <div className="w-full text-center">
                    <AnimatedButton
                      variant="primary"
                      size="lg"
                      className="w-full h-12 "
                      type="submit"
                    >
                      Send Inquiry
                    </AnimatedButton>
                  </div>
                </form>
              </CardContent>
            </Card>

            <p className="mt-8 text-center text-sm text-neutral-700">
              Not Interested to submit the form?{" "}
              <Link
                href={bookCallHref}
                className="font-semibold text-blue-500 hover:text-blue-800 underline underline-offset-4"
              >
                Book A Call Directly
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
