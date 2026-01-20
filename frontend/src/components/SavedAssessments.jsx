import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import * as api from '@/services/api';
import { 
  ArrowLeft, 
  Plus, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Loader2,
  Trash2,
  Play,
  Eye,
  AlertCircle
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from 'sonner';

const departmentLabels = {
  finance: 'Finance & Accounting',
  operations: 'Operations',
  sales: 'Sales & Marketing',
  hr: 'Human Resources',
  it: 'IT & Technology',
  legal: 'Legal & Compliance',
  customerService: 'Customer Service',
  supply: 'Supply Chain',
  other: 'Other'
};

export const SavedAssessments = ({ sessionId, onBack, onResume, onStartNew }) => {
  const [assessments, setAssessments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadAssessments();
  }, [sessionId]);

  const loadAssessments = async () => {
    setIsLoading(true);
    try {
      const data = await api.listAssessments(sessionId);
      setAssessments(data);
    } catch (error) {
      console.error('Failed to load assessments:', error);
      toast.error('Failed to load saved assessments');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    
    try {
      await api.deleteAssessment(deleteId);
      setAssessments(prev => prev.filter(a => a.id !== deleteId));
      toast.success('Assessment deleted');
    } catch (error) {
      console.error('Failed to delete assessment:', error);
      toast.error('Failed to delete assessment');
    } finally {
      setDeleteId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                Saved Assessments
              </h1>
              <p className="text-sm text-muted-foreground">
                View and continue your previous assessments
              </p>
            </div>
          </div>
          <Button onClick={onStartNew} className="gap-2">
            <Plus className="w-4 h-4" />
            New Assessment
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : assessments.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">
                No Saved Assessments
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                You haven&apos;t started any assessments yet. Begin your first AI opportunity analysis to identify potential improvements in your business processes.
              </p>
              <Button onClick={onStartNew} size="lg" className="gap-2">
                <Plus className="w-5 h-5" />
                Start Your First Assessment
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {assessments.map((assessment) => (
              <Card 
                key={assessment.id}
                className={cn(
                  "transition-all hover:shadow-md",
                  assessment.status === 'completed' && "border-l-4 border-l-success"
                )}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-semibold text-lg text-foreground truncate">
                          {assessment.process_name}
                        </h3>
                        <Badge variant={assessment.status === 'completed' ? 'success' : 'warning'}>
                          {assessment.status === 'completed' ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Completed
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3 mr-1" />
                              In Progress
                            </>
                          )}
                        </Badge>
                      </div>
                      
                      {assessment.process_description && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {assessment.process_description}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                        {assessment.department && (
                          <span className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {departmentLabels[assessment.department] || assessment.department}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDate(assessment.updated_at || assessment.created_at)}
                        </span>
                        {assessment.results && (
                          <span className="flex items-center gap-1 text-primary font-medium">
                            {assessment.results.ai_opportunities_count || 0} AI opportunities
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteId(assessment.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => onResume(assessment)}
                        className="gap-2"
                      >
                        {assessment.status === 'completed' ? (
                          <>
                            <Eye className="w-4 h-4" />
                            View Results
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            Continue
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  {/* Results Preview for completed assessments */}
                  {assessment.status === 'completed' && assessment.results && (
                    <div className="mt-4 pt-4 border-t flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">
                          {assessment.results.data_readiness_score || 0}
                        </p>
                        <p className="text-xs text-muted-foreground">Data Readiness</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-success">
                          {assessment.results.priority_score || 0}
                        </p>
                        <p className="text-xs text-muted-foreground">Priority Score</p>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">Top Recommendations</p>
                        <div className="flex flex-wrap gap-1">
                          {assessment.results.recommendations?.slice(0, 3).map((rec, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {rec.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              Delete Assessment
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this assessment? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SavedAssessments;
