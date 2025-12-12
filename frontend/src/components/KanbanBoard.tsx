import { DragDropContext, Draggable, Droppable, DropResult } from '@hello-pangea/dnd';
import { useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, Chip, Stack, Typography, Tooltip, IconButton } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Application, ApplicationStatus } from '../types';

type Column = {
  id: ApplicationStatus;
  title: string;
  items: Application[];
};

type Props = {
  columns: Column[];
  onDragEnd: (id: number, status: ApplicationStatus) => Promise<void>;
  canDrag?: boolean;
};

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  APPLIED: '#2196f3',
  REVIEWING: '#ff9800',
  INTERVIEW: '#9c27b0',
  OFFERED: '#4caf50',
  REJECTED: '#f44336',
};

const KanbanBoard = ({ columns, onDragEnd, canDrag = true }: Props) => {
  const navigate = useNavigate();

  const handleDragEnd = async (result: DropResult) => {
    if (!canDrag) return;
    if (!result.destination) return;
    const appId = Number(result.draggableId);
    const newStatus = result.destination.droppableId as ApplicationStatus;
    if (result.source.droppableId === newStatus) return;
    await onDragEnd(appId, newStatus);
  };

  const handleCardClick = (appId: number) => {
    if (canDrag) {
      navigate(`/application/${appId}`);
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ overflowX: 'auto', pb: 2 }}>
        {columns.map((column) => (
          <Droppable droppableId={column.id} key={column.id} isDropDisabled={!canDrag}>
            {(provided, snapshot) => (
              <Box
                ref={provided.innerRef}
                {...provided.droppableProps}
                sx={{
                  width: 280,
                  minWidth: 280,
                  minHeight: 400,
                  background: snapshot.isDraggingOver ? '#e0f2fe' : '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 2,
                  p: 1,
                  transition: 'background 0.2s',
                }}
              >
                <Box display="flex" alignItems="center" gap={1} sx={{ mb: 1, px: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: STATUS_COLORS[column.id],
                    }}
                  />
                  <Typography variant="subtitle1" fontWeight={700}>
                    {column.title}
                  </Typography>
                  <Chip label={column.items.length} size="small" />
                </Box>
                {column.items.map((app, idx) => (
                  <Draggable 
                    draggableId={String(app.id)} 
                    index={idx} 
                    key={app.id}
                    isDragDisabled={!canDrag}
                  >
                    {(dragProvided, dragSnapshot) => (
                      <Card
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                        {...dragProvided.dragHandleProps}
                        variant="outlined"
                        sx={{ 
                          mb: 1,
                          cursor: canDrag ? 'grab' : 'default',
                          opacity: !canDrag ? 0.9 : 1,
                          boxShadow: dragSnapshot.isDragging ? 4 : 0,
                          transition: 'all 0.2s',
                          '&:hover': {
                            borderColor: 'primary.main',
                            boxShadow: canDrag ? 2 : 0,
                          }
                        }}
                      >
                        <CardContent sx={{ position: 'relative', pb: '12px !important' }}>
                          {!canDrag ? (
                            <LockIcon 
                              sx={{ 
                                position: 'absolute', 
                                top: 8, 
                                right: 8, 
                                fontSize: 14, 
                                color: 'text.disabled' 
                              }} 
                            />
                          ) : (
                            <Tooltip title="View Details">
                              <IconButton
                                size="small"
                                sx={{ 
                                  position: 'absolute', 
                                  top: 4, 
                                  right: 4,
                                  opacity: 0.6,
                                  '&:hover': { opacity: 1, backgroundColor: 'primary.light', color: 'white' }
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCardClick(app.id);
                                }}
                              >
                                <VisibilityIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          )}
                          <Typography variant="subtitle2" fontWeight={700} sx={{ pr: 3 }}>
                            {app.candidate.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {app.job.title}
                          </Typography>
                          <Typography variant="caption" color="text.disabled" display="block">
                            {app.candidate.email}
                          </Typography>
                          {app.appliedAt && (
                            <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5, display: 'block' }}>
                              {new Date(app.appliedAt).toLocaleDateString()}
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </Box>
            )}
          </Droppable>
        ))}
      </Stack>
    </DragDropContext>
  );
};

export default KanbanBoard;


