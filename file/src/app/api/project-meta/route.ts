import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projectMeta } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const existing = await db.select().from(projectMeta).limit(1);
    
    if (existing.length > 0) {
      return NextResponse.json({ success: true, data: existing[0] });
    }

    // Seed default record if empty
    const seeded = await db
      .insert(projectMeta)
      .values({
        projectTitle: "Payroll Management System",
        subtitle: "Enterprise Grade Automated Salary & Workforce Processing System",
        studentName: "Alex Johnson",
        rollNo: "CS-2026-8941",
        guideName: "Dr. Robert Miller, Ph.D.",
        institution: "Department of Computer Science & Information Technology",
        university: "Metropolitan University of Technology",
        degree: "Bachelor of Technology (B.Tech) in Computer Science",
        academicYear: "2025-2026",
        submittedDate: "May 2026",
      })
      .returning();

    return NextResponse.json({ success: true, data: seeded[0] });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        // Fallback default
        data: {
          projectTitle: "Payroll Management System",
          subtitle: "Enterprise Grade Automated Salary & Workforce Processing System",
          studentName: "Alex Johnson",
          rollNo: "CS-2026-8941",
          guideName: "Dr. Robert Miller, Ph.D.",
          institution: "Department of Computer Science & Information Technology",
          university: "Metropolitan University of Technology",
          degree: "Bachelor of Technology (B.Tech) in Computer Science",
          academicYear: "2025-2026",
          submittedDate: "May 2026",
        },
      },
      { status: 200 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const existing = await db.select().from(projectMeta).limit(1);

    if (existing.length > 0) {
      const updated = await db
        .update(projectMeta)
        .set({
          projectTitle: body.projectTitle,
          subtitle: body.subtitle,
          studentName: body.studentName,
          rollNo: body.rollNo,
          guideName: body.guideName,
          institution: body.institution,
          university: body.university,
          degree: body.degree,
          academicYear: body.academicYear,
          submittedDate: body.submittedDate,
          updatedAt: new Date(),
        })
        .where(eq(projectMeta.id, existing[0].id))
        .returning();

      return NextResponse.json({ success: true, data: updated[0] });
    } else {
      const created = await db
        .insert(projectMeta)
        .values(body)
        .returning();
      return NextResponse.json({ success: true, data: created[0] });
    }
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
