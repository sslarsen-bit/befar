import { notFound } from 'next/navigation';
import { InspectionDetail } from '@/components/dashboard/inspection-detail';
import {
  getInspection,
  getInspectionRooms,
  getInspectionPhotos,
  getInspectionAnswers,
  getInspectionQuotes,
  getCustomer,
  getQuestionsForJobType,
} from '@/lib/mock-data';

interface Props {
  params: { id: string };
}

export default function InspectionDetailPage({ params }: Props) {
  const inspection = getInspection(params.id);
  if (!inspection) notFound();

  const customer = getCustomer(inspection.customer_id);
  const rooms = getInspectionRooms(params.id);
  const photos = getInspectionPhotos(params.id);
  const answers = getInspectionAnswers(params.id);
  const questions = getQuestionsForJobType(inspection.job_type);
  const quotes = getInspectionQuotes(params.id);

  return (
    <InspectionDetail
      inspection={inspection}
      customer={customer}
      rooms={rooms}
      photos={photos}
      answers={answers}
      questions={questions}
      quotes={quotes}
    />
  );
}
